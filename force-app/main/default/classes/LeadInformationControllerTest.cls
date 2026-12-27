@isTest
private class LeadInformationControllerTest {

    @isTest
    static void getLeadDetailsReturnsLeadInformation() {
        Lead leadRecord = new Lead(
            FirstName = 'Test',
            LastName = 'Lead',
            Company = 'Test Company',
            Email = 'test.lead@example.com',
            Phone = '555-0100'
        );
        insert leadRecord;

        Test.startTest();
        Lead result = LeadInformationController.getLeadDetails(leadRecord.Id);
        Test.stopTest();

        System.assertNotEquals(null, result, 'The lead should be returned');
        System.assertEquals(leadRecord.Id, result.Id, 'The returned lead should match the requested lead');
        System.assertEquals('Test', result.FirstName, 'The lead first name should be returned');
        System.assertEquals('Test Company', result.Company, 'The lead company should be returned');
        System.assertEquals('test.lead@example.com', result.Email, 'The lead email should be returned');
        System.assertEquals('555-0100', result.Phone, 'The lead phone should be returned');
    }

    @isTest
    static void updateLeadUpdatesAndReturnsLead() {
        Lead leadRecord = new Lead(
            FirstName = 'Original',
            LastName = 'Lead',
            Company = 'Original Company',
            Email = 'original@example.com',
            Phone = '555-0200'
        );
        insert leadRecord;

        leadRecord.FirstName = 'Updated';
        leadRecord.Company = 'Updated Company';
        leadRecord.Email = 'updated@example.com';
        leadRecord.Phone = '555-0300';

        Test.startTest();
        Lead result = LeadInformationController.updateLead(leadRecord);
        Test.stopTest();

        Lead updatedLead = [
            SELECT FirstName, Company, Email, Phone
            FROM Lead
            WHERE Id = :leadRecord.Id
        ];

        System.assertEquals('Updated', result.FirstName, 'The returned lead should contain updated values');
        System.assertEquals('Updated Company', result.Company, 'The returned company should be updated');
        System.assertEquals('updated@example.com', result.Email, 'The returned email should be updated');
        System.assertEquals('555-0300', result.Phone, 'The returned phone should be updated');
        System.assertEquals(updatedLead.FirstName, result.FirstName, 'The database record should be updated');
        System.assertEquals(updatedLead.Company, result.Company, 'The database company should be updated');
        System.assertEquals(updatedLead.Email, result.Email, 'The database email should be updated');
        System.assertEquals(updatedLead.Phone, result.Phone, 'The database phone should be updated');
    }
}
