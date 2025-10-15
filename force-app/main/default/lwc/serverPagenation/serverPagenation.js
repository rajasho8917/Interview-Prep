import { LightningElement ,track,wire } from 'lwc';
import getContacts from '@salesforce/apex/contactPaginationController.getContacts';
import getContactCount from '@salesforce/apex/contactPaginationController.getContactCount';
const columns =[
    {label:'Name',fieldName:'Name',type:'text'},
    {label:'Email',fieldName:'Email',type:'text'},
    {label:'Phone',fieldName:'Phone',type:'text'},
    {label:'createdDate',fieldName:'CreatedDate',type:'date'}
]

export default class ServerPagenation extends LightningElement {
    columns = columns; 
    @track contacts = [];
    pageNumber = 1;
    pageSize = 5;
    totalContacts = 0;

    connectedCallback(){
        this.InitPagination();
    }
   async InitPagination(){
        const total = await getContactCount();
        this.totalContacts = Math.ceil(total/this.pageSize);
        this.featchContacts();
   }
   async featchContacts(){
        this.contacts = await getContacts({pageSize : this.pageSize ,pagenumber :this.pageNumber});
   }

   previous(){
        if(this.pageNumber > 1){
            this.pageNumber--;
            this.featchContacts();
        }

   }
   next(){
        if(this.pageNumber < this.totalContacts){
            this.pageNumber++;
            this.featchContacts();
        }
   }
   get isPreviousDisabled(){
        return this.pageNumber === 1;
   }

   get isNextDisabled(){
        return this.pageNumber === this.totalContacts;
   }
}