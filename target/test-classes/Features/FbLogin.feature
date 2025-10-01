@login
Feature: To Validate The Login Functionality of Facebook Application

Background:
Given User Have To Launch The Facebook Application Through ChromeBrowser
And User Have To Maximize The Window
@smoke
Scenario: To validate the login functionality with valid username and invalid pwd
When User Have To Enter The Valid UserName and Invalid Password
    
    |smartskillstechnologies123@gmail.com|sstech@123|
       
And User Have To Click The Login button
Then User Have To Close Browser 
@sanity
Scenario: To validate the login functionality with Invalid username and invalid pwd
Given User Have To Launch The Facebook Application Through ChromeBrowser
And User Have To Maximize The Window
When User Have To Enter The InValid UserName and Invalid Password

 |suresh123@gmail.com|suresh@123|
 |sundar123@gmail.com|sundar@123|
 |raj123@gmail.com|raj@123|
 |sugumar123@gmail.com|sugumar@123|
 
And User Have To Click The Login button
Then User Have To Close Browser 
@regression
Scenario: To validate the login functionality with Invalid username and valid pwd
When User Have To Enter The InValid UserName and valid Password
|username|ram123@gmail.com|
|password|ram@123|
And User Have To Click The Login button
Then User Have To Close Browser 

@formal
Scenario: To validate the login functionality with Invalid username and valid pwd
When User Have To Enter The Valid UserName and valid Password
|username|password|
|sathish123@gmail.com|sathis@123|
|sathya123@gmail.com|sathya@123|
|Adhavan123@gmail.com|adhavan@123|
|sudharsan123@gmail.com|sudharsan@123|

And User Have To Click The Login button
Then User Have To Close Browser 


 	
 




 

