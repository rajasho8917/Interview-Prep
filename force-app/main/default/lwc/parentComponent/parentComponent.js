import { LightningElement } from 'lwc';

export default class ParentComponent extends LightningElement {
    parentMessage = 'Hllo from parent';
    comeschield;

    handleParent(event){
        this.comeschield = event.detail;
    }
}