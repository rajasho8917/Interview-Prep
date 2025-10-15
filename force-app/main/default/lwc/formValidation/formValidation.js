import { LightningElement, track } from 'lwc';
import createContact from '@salesforce/apex/getAccountData.createContact';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';

export default class FormValidation extends NavigationMixin(LightningElement) {
    @track firstName = '';
    @track email = '';
    @track phone = '';
    @track contactId;

    handleFirstNameChange(event) {
        this.firstName = event.target.value;
    }
    
    handleEmailChange(event) {
        this.email = event.target.value;
    }
    
    handlePhoneChange(event) {
        this.phone = event.target.value;
    }

    async createContact() {
        if (!this.isInputValid()) {
            this.showToast('Error', 'Please correct the validation errors.', 'error');
            return;
        }       
        
        try {
            const result = await createContact({ 
                name: this.firstName, 
                email: this.email, 
                phone: this.phone 
            });
            
            this.contactId = result.id; // Store the contact ID
            this.showToast('Success', 'Contact created successfully!', 'success');
            this.navigateToRecord(this.contactId);
            this.clearFields();
            
        } catch (error) {
            console.error('Error creating contact:', error);
            this.showToast('Error', 'Failed to create contact: ' + this.getErrorMessage(error), 'error');
        }
    }  

    navigateToRecord(contactId) {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: contactId,
                objectApiName: 'Contact',
                actionName: 'view'
            }
        });
    }

    isInputValid() {
        let isValid = true;
        const inputFields = this.template.querySelectorAll('lightning-input');
        
        inputFields.forEach(inputField => {
            if (!inputField.checkValidity()) {
                inputField.reportValidity();
                isValid = false;
            }
        });
        return isValid;
    }

    clearFields() {
        this.firstName = '';
        this.email = '';
        this.phone = '';
        
        // Clear the actual input fields in the DOM
        const inputFields = this.template.querySelectorAll('lightning-input');
        inputFields.forEach(field => {
            field.value = '';
        });
    }

    showToast(title, message, variant) {
        const toastEvent = new ShowToastEvent({ 
            title, 
            message, 
            variant 
        });
        this.dispatchEvent(toastEvent);
    }

    getErrorMessage(error) {
        let message = 'Unknown error';
        
        if (error.body) {
            if (Array.isArray(error.body)) {
                message = error.body.map(e => e.message).join(', ');
            } else if (error.body.message) {
                message = error.body.message;
            } else if (error.body.pageErrors && error.body.pageErrors[0]) {
                message = error.body.pageErrors[0].message;
            }
        } else if (error.message) {
            message = error.message;
        }
        
        return message;
    }
}