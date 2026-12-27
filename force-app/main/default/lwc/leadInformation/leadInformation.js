import { LightningElement, api, wire } from 'lwc';

import getLeadDetails from '@salesforce/apex/LeadInformationController.getLeadDetails';
import updateLead from '@salesforce/apex/LeadInformationController.updateLead';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';

export default class LeadInformation extends LightningElement {

    @api recordId;

    lead;
    wiredLeadResult;

    isEditing = false;
    isLoading = true;

    email = '';
    phone = '';
    status = '';
    leadSource = '';

    @wire(getLeadDetails, { recordId: '$recordId' })
    wiredLead(result) {

        this.wiredLeadResult = result;

        const { data, error } = result;

        if (data) {
            this.lead = data;
            this.isLoading = false;
        } 
        else if (error) {
            this.isLoading = false;
            this.showToast(
                'Error',
                this.getErrorMessage(error),
                'error'
            );
        }
    }

    get statusOptions() {
        return [
            { label: 'Open - Not Contacted', value: 'Open - Not Contacted' },
            { label: 'Working - Contacted', value: 'Working - Contacted' },
            { label: 'Closed - Converted', value: 'Closed - Converted' },
            { label: 'Closed - Not Converted', value: 'Closed - Not Converted' }
        ];
    }

    get leadSourceOptions() {
        return [
            { label: 'Web', value: 'Web' },
            { label: 'Phone Inquiry', value: 'Phone Inquiry' },
            { label: 'Partner Referral', value: 'Partner Referral' },
            { label: 'Purchased List', value: 'Purchased List' },
            { label: 'Other', value: 'Other' }
        ];
    }

    get displayName() {
    return this.lead?.Name || '--';
   }

    get displayCompany() {
    return this.lead?.Company || '--';
    }

    get displayEmail() {
    return this.lead?.Email || '--';
    }

    get displayPhone() {
    return this.lead?.Phone || '--';
    }

    get displayStatus() {
    return this.lead?.Status || '--';
    }

    get displayLeadSource() {
    return this.lead?.LeadSource || '--';
    }

    get displayIndustry() {
    return this.lead?.Industry || '--';
    }

    handleEdit() {

        this.email = this.lead.Email || '';
        this.phone = this.lead.Phone || '';
        this.status = this.lead.Status || '';
        this.leadSource = this.lead.LeadSource || '';

        this.isEditing = true;
    }

    handleEmailChange(event) {
        this.email = event.target.value;
    }

    handlePhoneChange(event) {
        this.phone = event.target.value;
    }

    handleStatusChange(event) {
        this.status = event.detail.value;
    }

    handleLeadSourceChange(event) {
        this.leadSource = event.detail.value;
    }

    async handleSave() {

        this.isLoading = true;

        const leadRecord = {
            Id: this.recordId,
            Email: this.email,
            Phone: this.phone,
            Status: this.status,
            LeadSource: this.leadSource
        };

        try {

            await updateLead({ leadRecord });

            await refreshApex(this.wiredLeadResult);

            this.isEditing = false;

            this.showToast(
                'Success',
                'Lead updated successfully!',
                'success'
            );

        } catch (error) {

            this.showToast(
                'Error',
                this.getErrorMessage(error),
                'error'
            );

        } finally {
            this.isLoading = false;
        }
    }

    handleCancel() {
        this.isEditing = false;
    }

    getErrorMessage(error) {

        if (error.body && error.body.message) {
            return error.body.message;
        }

        return 'Something went wrong. Please try again.';
    }

    showToast(title, message, variant) {

        const event = new ShowToastEvent({
            title,
            message,
            variant
        });

        this.dispatchEvent(event);
    }
}