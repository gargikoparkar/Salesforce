public with sharing class LeadInformationController {

    @AuraEnabled(cacheable=true)
    public static Lead getLeadDetails(Id recordId) {

        return [
            SELECT Id, Name, FirstName, Company, Email, Phone,
                   Status, LeadSource, Industry
            FROM Lead
            WHERE Id = :recordId
            LIMIT 1
        ];
    }

    @AuraEnabled
    public static Lead updateLead(Lead leadRecord) {

        update leadRecord;

        return [
            SELECT Id, Name, FirstName, Company, Email, Phone,
                   Status, LeadSource, Industry
            FROM Lead
            WHERE Id = :leadRecord.Id
            LIMIT 1
        ];
    }
}
