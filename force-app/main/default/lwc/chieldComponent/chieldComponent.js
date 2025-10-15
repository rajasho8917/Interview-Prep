import { api, LightningElement, track } from 'lwc';

export default class ChieldComponent extends LightningElement {
    @api message;

    handleClick() {
        const sndToparrent = 'Hllo from chield';
        const event = new CustomEvent("senetoparent",{
            detail: sndToparrent
        })
        this.dispatchEvent(event);
    }
}