import { LightningElement, track, wire } from 'lwc';
import getAccounts from '@salesforce/apex/performingAccountsController.getAccount';
const ACCCOLUMNS =[
    {label: 'Account Name',fieldName: 'Name',type: 'text'},
    {label: 'Account Industry',fieldName: 'Industry',type: 'text'},
    {label: 'Account Annual Revenue',fieldName: 'AnnualRevenue',type: 'currency'},
    {label: 'Account Phone',fieldName: 'Phone',type: 'phone'},
]
const OPPCOLUMNS = [
    {label: 'Opportunity Name',fieldName: 'Name',type: 'text'},
    {label: 'Opportunity Amount',fieldName: 'Amount',type: 'currency'},
    {label: 'Opportunity Stage',fieldName: 'StageName',type: 'text'},
    {label: 'Opportunity Close Date',fieldName: 'CloseDate',type: 'date'}
]
export default class RevenueAccounts extends LightningElement {
    columnsop = OPPCOLUMNS;
    columns = ACCCOLUMNS;
    selectedaccountId;
    selectedaccName;
    @track accountData = [];
    error;
    @track opportunitiesData = [];

    @wire(getAccounts) 
    accounts({error,data}){
        if(data){
            this.accountData = data.map(account => {
            return {
                Id: account.Id ,
                Name: account.Name,
                Industry: account.Industry || 'N/A',
                AnnualRevenue: account.AnnualRevenue || 'N/A',
                Phone: account.Phone || 'N/A',
                Opportunities: account.Opportunities || []
            }
            });
            this.error=null;
        }
        if(error){
            this.error = error;
            this.accountData = null;
            console.log('error: ' + JSON.stringify(error));
        }
    }

    handleRowSelection(event){
        this.selectedaccountId = event.detail.selectedRows[0].Id;
        this.selectedaccName = event.detail.selectedRows[0].Name;
        const opportunities = event.detail.selectedRows[0].Opportunities;
        console.log('opportunities: ' + JSON.stringify(opportunities));
        console.log('selectedaccountId: ' + this.selectedaccountId);
        this.opportunitiesData = opportunities.map(curentItem => {
            return {
                Id: curentItem.Id,
                Name: curentItem.Name,
                Amount: curentItem.Amount,
                StageName: curentItem.StageName,
                CloseDate: curentItem.CloseDate
            }
        })
    }

    get asOpportunites(){
        return this.opportunitiesData.length > 0;
    }
}