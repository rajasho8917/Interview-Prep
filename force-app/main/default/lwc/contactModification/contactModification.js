import { LightningElement , api , wire} from 'lwc';
import getContact from '@salesforce/apex/getSobjects.getContact';
const columnsCon = [
    {label:'Name',fieldName:'Name',type:'text'},
    {label:'Phone',fieldName:'Phone',type:'phone'},
    {label:'Email',fieldName:'Email',type:'email'}
]

export default class ContactModification extends LightningElement {
    columns = columnsCon;
    @api accountId;

    @wire(getContact,{AccountId:'$accountId'})
    contactsData;
    
}