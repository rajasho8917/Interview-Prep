import { LightningElement , wire} from 'lwc';
import getAccount from '@salesforce/apex/getAccountData.getAccount';
import {publish , MessageContext} from 'lightning/messageService';
import ACCOUNT_CHANNEL from '@salesforce/messageChannel/AccountMessaging__c';

const columnsAcc =[
    {label:'Name',fieldName:'Name',type:'text'},
    {label:'Phone',fieldName:'Phone',type:'phone'},
    {label:'Industry',fieldName:'Industry',type:'text'},
    {label:'Type',fieldName:'Type',type:'text'}
]

export default class AccountController extends LightningElement {
    columns = columnsAcc;
    selectedValue;

    @wire(getAccount) accountsData;
    
    @wire(MessageContext) messageContext;

    handleRowSelection(event){
        this.selectedValue = event.detail.selectedRows[0].Id;
        console.log('selectedValue',this.selectedValue);
        this.handlePublish();
    }
    handlePublish(){
        publish(this.messageContext,ACCOUNT_CHANNEL,{recordId:this.selectedValue});
    }
}