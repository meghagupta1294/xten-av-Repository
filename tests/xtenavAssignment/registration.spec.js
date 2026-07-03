import {test,expect} from "@playwright/test"
import RegistrationPage from "../../pageObject/xtenavPageObject/RegistrationPage";
import fs from "fs";
let userData=fs.readFileSync("C:/Users/sgarg/OneDrive/Desktop/xten-av playwright/Utils/registerTestData.json")
let data=JSON.parse(userData)

test.describe("registration page",()=>{
    let registrationPageObj;
    test.beforeEach("",async({page})=>{
        registrationPageObj=new RegistrationPage(page);
        await registrationPageObj.navigate();
        await registrationPageObj.page.waitForLoadState('domcontentloaded');
    });
    test.fixme("Valid registration",async()=>{
        await registrationPageObj.validRegisteration(data.name,data.email,data.orgName,data.password,data.contactNo,data.country,data.state);
        await expect(registrationPageObj.page).toHaveTitle("XTEN-AV - Onboarding",{timeout:20000});
    });
    test("Empty form submission",async()=>{
        await registrationPageObj.emptyMandatoryFields();
        await expect(registrationPageObj.continueButton).toHaveClass("button button-primary disabled");
        console.log("continue button is disabled when mandatory fields are empty");
    });
    test("Invalid email validation",async()=>{
        const email='meghagmail.com';
        await registrationPageObj.invalidEmailRegistration(data.name,email,data.orgName,data.password)
        await expect(registrationPageObj.countryDD).not.toBeVisible();
    });
    test("Password mismatch",async()=>{
        console.log("no confirm password textfield present")
    })
    test("Weak password",async()=>{
        const password='123456789'
        await registrationPageObj.weakPasswordRegistration(data.name,data.email,data.orgName,password)
        await expect(registrationPageObj.passwordErrorMessage).toHaveText("Password must be 8–20 chars and include uppercase, lowercase, number & special character.")
    })
    test("Phone number validation",async()=>{
        const contactNo='34567'
        await registrationPageObj.invalidContactNoRegisteration(data.name,data.email,data.orgName,data.password,contactNo,data.country,data.state)
        await expect(registrationPageObj.mobileErrorMessage).toHaveText("Please enter a valid contact number")
    })
    test("Terms not accepted",async()=>{
        await registrationPageObj.termsConditionNotChecked(data.name,data.email,data.orgName,data.password);
        await expect(registrationPageObj.continueButton).toHaveClass("button button-primary disabled");
        await expect(registrationPageObj.countryDD).not.toBeVisible();
    })

});