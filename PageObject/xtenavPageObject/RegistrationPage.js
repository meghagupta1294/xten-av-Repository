class RegistrationPage{
    constructor(page){
        this.page=page;
        this.nameTF=page.getByRole('textbox',{name:"Enter your name"});
        this.emailTF=page.getByRole('textbox',{name:"Enter your work email"});
        this.orgNameTF=page.getByRole('textbox',{name:"Enter your organization name"});
        this.passwordTF=page.getByRole('textbox',{name:"••••••••"});
        this.termsConditionCB=page.locator("//div[@class='form-row']//input[@class='checkbox']");
        this.continueButton=page.locator("//div[@id='continueBtn']");
        this.countryDD=page.locator("//div[@class='form-step active']//select[@id='id_country']");
        this.contactNumberTF=page.locator("//input[@id='phone']");
        this.stateDD=page.locator("//div[@class='form-step active']//select[@id='id_state']");
        this.signupCB=page.locator("#smsOptIn");
        this.signupButton=page.getByRole('button',{name:'Sign up'});
        this.passwordErrorMessage=page.locator("//div[@id='password-error']");
        this.mobileErrorMessage=page.locator("//div[@id='phone-error']");

    }
    async navigate(){
        await this.page.goto("https://app.xtenav.com/register");

    }

    async validRegisteration(name,email,orgName,password,contactNo,country,state){
        await this.nameTF.fill(name);
        await this.emailTF.fill(email);
        await this.orgNameTF.fill(orgName);
        await this.passwordTF.fill(password);
        await this.termsConditionCB.check();
        await this.continueButton.click();
        await this.countryDD.waitFor({state:'visible'});
        await this.countryDD.selectOption(country);
        await this.contactNumberTF.fill(contactNo);
        await this.page.waitForTimeout(1000);                   
        await this.stateDD.selectOption(state);
        await this.signupCB.check();
        await this.signupButton.click();

    }

    async emptyMandatoryFields(){
        return this.continueButton.isDisabled();

    }

    async invalidEmailRegistration(name,email,orgName,password){
        await this.nameTF.fill(name);
        await this.emailTF.fill(email);
        await this.orgNameTF.fill(orgName);
        await this.passwordTF.fill(password);
        await this.termsConditionCB.check();
        await this.continueButton.click();
        
    }

    async weakPasswordRegistration(name,email,orgName,password){
        await this.nameTF.fill(name);
        await this.emailTF.fill(email);
        await this.orgNameTF.fill(orgName);
        await this.passwordTF.fill(password);
        await this.termsConditionCB.check();
        await this.continueButton.click();
        await this.passwordErrorMessage.textContent();
        
    }

    async invalidContactNoRegisteration(name,email,orgName,password,contactNo,country,state){
        await this.nameTF.fill(name);
        await this.emailTF.fill(email);
        await this.orgNameTF.fill(orgName);
        await this.passwordTF.fill(password);
        await this.termsConditionCB.check();
        await this.continueButton.click();
        await this.countryDD.waitFor({state:'visible'});
        await this.countryDD.selectOption(country);
        await this.contactNumberTF.fill(contactNo);
        await this.stateDD.waitFor({state:'visible'});
        await this.stateDD.selectOption(state);
        await this.signupCB.check();
        await this.signupButton.click();
        await this.mobileErrorMessage.textContent();

    }

    async termsConditionNotChecked(name,email,orgName,password){
        await this.nameTF.fill(name);
        await this.emailTF.fill(email);
        await this.orgNameTF.fill(orgName);
        await this.passwordTF.fill(password);
        await this.continueButton.click({force:true});
    }


}
export default RegistrationPage