import { LightningElement,wire ,track} from 'lwc';
import getAccount from '@salesforce/apex/getSobjects.getAccount';
const columnsAcc =[
    {label:'Name',fieldName:'Name',type:'text'},
    {label:'Phone',fieldName:'Phone',type:'phone'},
    {label:'Industry',fieldName:'Industry',type:'text'},
    {label:'Type',fieldName:'Type',type:'text'}
]
export default class AccountModification extends LightningElement {
    columns = columnsAcc;
    @track selectedValue;

    @wire(getAccount)
    accountsData;
    
    handleRowSelection(event){
        this.selectedValue = event.detail.selectedRows[0].Id;
        console.log('selectedValue',this.selectedValue);
    }
}