package org.step;

import java.time.Duration;
import java.util.List;
import java.util.Map;

import org.helping.BaseClass;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;

public class Stepdefinition extends BaseClass {
	
	@Given("User Have To Launch The Facebook Application Through ChromeBrowser")
	public void user_Have_To_Launch_The_Facebook_Application_Through_ChromeBrowser() {
		launchBrowser();
		driver.get("https://www.facebook.com/");
	    driver.manage().timeouts().implicitlyWait(Duration.ofMillis(4000));
	    
	}

	@Given("User Have To Maximize The Window")
	public void user_Have_To_Maximize_The_Window() {
		driver.manage().window().maximize();
	}
//DATA TABLE --Without Header 
	@When("User Have To Enter The Valid UserName and Invalid Password")
	public void user_Have_To_Enter_The_Valid_UserName_and_Invalid_Password(io.cucumber.datatable.DataTable d) {
        //asList()  ----> we can access 1D List datas
		List<String> l = d.asList();
		WebElement userName = driver.findElement(By.id("email"));
		userName.sendKeys(l.get(0));
		
		WebElement pwd = driver.findElement(By.name("pass"));
		pwd.sendKeys(l.get(1));
	}

	@When("User Have To Click The Login button")
	public void user_Have_To_Click_The_Login_button() {
		driver.findElement(By.name("login")).click();
	}
	
	@When("User Have To Enter The InValid UserName and Invalid Password")
	public void user_Have_To_Enter_The_InValid_UserName_and_Invalid_Password(io.cucumber.datatable.DataTable d) {
       //asLists() ----> we can access 2D List datas
		List<List<String>> allList = d.asLists();
        List<String> l = allList.get(2);
        
        WebElement userName = driver.findElement(By.id("emails"));
		userName.sendKeys(l.get(0));
		
		WebElement pwd = driver.findElement(By.name("pass"));
		pwd.sendKeys(l.get(1));
        
	}

	@Then("User Have To Close Browser")
	public void user_Have_To_Close_Browser() {
		driver.quit();
	} 
	
	//DATA TABLE --With Header --Map
	@When("User Have To Enter The InValid UserName and valid Password")
	public void user_Have_To_Enter_The_InValid_UserName_and_valid_Password(io.cucumber.datatable.DataTable d) {
        //asMap() ----> we can access 1D Map datas
		Map<String, String> m = d.asMap(String.class,String.class);
	String email = m.get("username");
	
	WebElement userName = driver.findElement(By.id("email"));
	userName.sendKeys(email);
	
	WebElement pwd = driver.findElement(By.name("pass"));
	pwd.sendKeys(m.get("password"));
	
	}
	
	@When("User Have To Enter The Valid UserName and valid Password")
	public void user_Have_To_Enter_The_Valid_UserName_and_valid_Password(io.cucumber.datatable.DataTable d) {
		//asMaps() -----> we can access 2D Map datas
	  List<Map<String, String>> allMap = d.asMaps();
	  Map<String, String> m = allMap.get(2);
	  
	  WebElement userName = driver.findElement(By.id("email"));
		userName.sendKeys(m.get("username"));
		
		WebElement pwd = driver.findElement(By.name("pass"));
		pwd.sendKeys(m.get("password"));
	  
	}
	


	@When("User Have To Enter The {string} and  {string}")
	public void user_Have_To_Enter_The_and(String username, String pwd) {
		driver.findElement(By.id("email")).sendKeys(username);
		driver.findElement(By.name("pass")).sendKeys(pwd);
	}
	
	@When("user have to click the CreatNewAc button")
	public void user_have_to_click_the_CreatNewAc_button() {
		driver.findElement(By.xpath("//a[text()='Create new account']")).click();
	}

	@When("User Have To Pass the Valid Credentials")
	public void user_Have_To_Pass_the_Valid_Credentials() {
		
	}

	@When("User Have To Click the SignUp button")
	public void user_Have_To_Click_the_SignUp_button() {
		driver.findElement(By.xpath("//button[text()='Sign Up']")).click();
	}

	
}
