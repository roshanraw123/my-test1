
export class NewCity{


    constructor (page){

        this.page = page;

        this.selectCity= page.locator("//a[contains ( text(), 'Allen')] ");

    }

    async Allen(){

await this.selectCity.click();


    }

}


