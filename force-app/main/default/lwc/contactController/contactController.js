import { LightningElement ,wire } from 'lwc';
import {subscribe , MessageContext , unsubscribe} from 'lightning/messageService';
import ACCOUNT_CHANNEL from '@salesforce/messageChannel/AccountMessaging__c';
import getSingleAccount from '@salesforce/apex/getAccountData.getSingleAccount';
import updateAccount from '@salesforce/apex/getAccountData.updateAccount';
import {refreshApex} from '@salesforce/apex';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';


const columnsAcc =[
    {label:'Name',fieldName:'Name',type:'text',editable:true},
    {label:'Phone',fieldName:'Phone',type:'phone',editable:true},
    {label:'Industry',fieldName:'Industry',type:'text',editable:true},
    {label:'Type',fieldName:'Type',type:'text',editable:true}
]

export default class ContactController extends LightningElement {
  columns = columnsAcc;

  subscription = null;
  accountId;
  accountRecord = [];
  draftValues = [];
  WiredAccountResult;
  @wire(MessageContext) messageContext;
  
  @wire(getSingleAccount,{recordId:'$accountId'})
  accountData(result){
    this.WiredAccountResult = result;
    const {data,error} = result;
    if(data){
        this.accountRecord = [data];
        console.log('data',this.accountRecord);
    }
    if(error){
        console.log('error',error);
    }
  }
  async handleSave(event){
    try{
      this.draftValues = event.detail.draftValues;
      console.log('draftValues',this.draftValues);
      await updateAccount({accList:this.draftValues});
      this.draftValues = [];
      await refreshApex(this.WiredAccountResult);
      this.handleToastMessage('Success','Account Updated Successfully','success');
    }catch{
      this.handleToastMessage('Error','Account Not Updated','error');
    }
  }

  handlesubscribe(){
    if(!this.subscription){
      this.subscription = subscribe(
        this.messageContext,
        ACCOUNT_CHANNEL,
        (message) => this.handleMessage(message)
      );
    }    
  }
    handleMessage(message){
        this.accountId = message.recordId;
        console.log('message',this.accountId);
    }  

    unsubscribeToMessage(){
        unsubscribe(this.subscription);
        this.subscription = null;
    }

    connectedCallback(){
        this.handlesubscribe();
    }
    disconnectedCallback(){
        this.unsubscribeToMessage();
    }
    handleToastMessage(title,message,variant){
        const evt = new ShowToastEvent({
            title:title,
            message:message,
            variant:variant
        });
        this.dispatchEvent(evt);
    }
}
