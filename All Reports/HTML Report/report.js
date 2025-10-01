$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("file:FbLogin.feature");
formatter.feature({
  "name": "To Validate The Login Functionality of Facebook Application",
  "description": "",
  "keyword": "Feature",
  "tags": [
    {
      "name": "@login"
    }
  ]
});
formatter.background({
  "name": "",
  "description": "",
  "keyword": "Background"
});
formatter.step({
  "name": "User Have To Launch The Facebook Application Through ChromeBrowser",
  "keyword": "Given "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Launch_The_Facebook_Application_Through_ChromeBrowser()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Maximize The Window",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Maximize_The_Window()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "To validate the login functionality with valid username and invalid pwd",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@login"
    },
    {
      "name": "@smoke"
    }
  ]
});
formatter.step({
  "name": "User Have To Enter The Valid UserName and Invalid Password",
  "rows": [
    {
      "cells": [
        "smartskillstechnologies123@gmail.com",
        "sstech@123"
      ]
    }
  ],
  "keyword": "When "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Enter_The_Valid_UserName_and_Invalid_Password(DataTable)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Click The Login button",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Click_The_Login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Close Browser",
  "keyword": "Then "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Close_Browser()"
});
formatter.result({
  "status": "passed"
});
formatter.background({
  "name": "",
  "description": "",
  "keyword": "Background"
});
formatter.step({
  "name": "User Have To Launch The Facebook Application Through ChromeBrowser",
  "keyword": "Given "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Launch_The_Facebook_Application_Through_ChromeBrowser()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Maximize The Window",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Maximize_The_Window()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "To validate the login functionality with Invalid username and invalid pwd",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@login"
    },
    {
      "name": "@sanity"
    }
  ]
});
formatter.step({
  "name": "User Have To Launch The Facebook Application Through ChromeBrowser",
  "keyword": "Given "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Launch_The_Facebook_Application_Through_ChromeBrowser()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Maximize The Window",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Maximize_The_Window()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Enter The InValid UserName and Invalid Password",
  "rows": [
    {
      "cells": [
        "suresh123@gmail.com",
        "suresh@123"
      ]
    },
    {
      "cells": [
        "sundar123@gmail.com",
        "sundar@123"
      ]
    },
    {
      "cells": [
        "raj123@gmail.com",
        "raj@123"
      ]
    },
    {
      "cells": [
        "sugumar123@gmail.com",
        "sugumar@123"
      ]
    }
  ],
  "keyword": "When "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Enter_The_InValid_UserName_and_Invalid_Password(DataTable)"
});
formatter.result({
  "error_message": "org.openqa.selenium.NoSuchElementException: no such element: Unable to locate element: {\"method\":\"css selector\",\"selector\":\"#emails\"}\n  (Session info: chrome\u003d140.0.7339.208)\nFor documentation on this error, please visit: https://www.selenium.dev/documentation/webdriver/troubleshooting/errors#no-such-element-exception\nBuild info: version: \u00274.21.0\u0027, revision: \u002779ed462ef4\u0027\nSystem info: os.name: \u0027Windows 10\u0027, os.arch: \u0027amd64\u0027, os.version: \u002710.0\u0027, java.version: \u002711.0.21\u0027\nDriver info: org.openqa.selenium.chrome.ChromeDriver\nCommand: [dc2250f8eb9437f79b53fc9b9d8f602f, findElement {value\u003demails, using\u003did}]\nCapabilities {acceptInsecureCerts: false, browserName: chrome, browserVersion: 140.0.7339.208, chrome: {chromedriverVersion: 140.0.7339.207 (17230b545fd..., userDataDir: C:\\Users\\Admin\\AppData\\Loca...}, fedcm:accounts: true, goog:chromeOptions: {debuggerAddress: localhost:59292}, networkConnectionEnabled: false, pageLoadStrategy: normal, platformName: windows, proxy: Proxy(), se:cdp: ws://localhost:59292/devtoo..., se:cdpVersion: 140.0.7339.208, setWindowRect: true, strictFileInteractability: false, timeouts: {implicit: 0, pageLoad: 300000, script: 30000}, unhandledPromptBehavior: dismiss and notify, webauthn:extension:credBlob: true, webauthn:extension:largeBlob: true, webauthn:extension:minPinLength: true, webauthn:extension:prf: true, webauthn:virtualAuthenticators: true}\nSession ID: dc2250f8eb9437f79b53fc9b9d8f602f\r\n\tat java.base/jdk.internal.reflect.NativeConstructorAccessorImpl.newInstance0(Native Method)\r\n\tat java.base/jdk.internal.reflect.NativeConstructorAccessorImpl.newInstance(NativeConstructorAccessorImpl.java:62)\r\n\tat java.base/jdk.internal.reflect.DelegatingConstructorAccessorImpl.newInstance(DelegatingConstructorAccessorImpl.java:45)\r\n\tat java.base/java.lang.reflect.Constructor.newInstance(Constructor.java:490)\r\n\tat org.openqa.selenium.remote.ErrorCodec.decode(ErrorCodec.java:167)\r\n\tat org.openqa.selenium.remote.codec.w3c.W3CHttpResponseCodec.decode(W3CHttpResponseCodec.java:138)\r\n\tat org.openqa.selenium.remote.codec.w3c.W3CHttpResponseCodec.decode(W3CHttpResponseCodec.java:50)\r\n\tat org.openqa.selenium.remote.HttpCommandExecutor.execute(HttpCommandExecutor.java:190)\r\n\tat org.openqa.selenium.remote.service.DriverCommandExecutor.invokeExecute(DriverCommandExecutor.java:216)\r\n\tat org.openqa.selenium.remote.service.DriverCommandExecutor.execute(DriverCommandExecutor.java:174)\r\n\tat org.openqa.selenium.remote.RemoteWebDriver.execute(RemoteWebDriver.java:518)\r\n\tat org.openqa.selenium.remote.ElementLocation$ElementFinder$2.findElement(ElementLocation.java:165)\r\n\tat org.openqa.selenium.remote.ElementLocation.findElement(ElementLocation.java:66)\r\n\tat org.openqa.selenium.remote.RemoteWebDriver.findElement(RemoteWebDriver.java:355)\r\n\tat org.openqa.selenium.remote.RemoteWebDriver.findElement(RemoteWebDriver.java:349)\r\n\tat org.step.Stepdefinition.user_Have_To_Enter_The_InValid_UserName_and_Invalid_Password(Stepdefinition.java:54)\r\n\tat ✽.User Have To Enter The InValid UserName and Invalid Password(file:FbLogin.feature:19)\r\n",
  "status": "failed"
});
formatter.step({
  "name": "User Have To Click The Login button",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Click_The_Login_button()"
});
formatter.result({
  "status": "skipped"
});
formatter.step({
  "name": "User Have To Close Browser",
  "keyword": "Then "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Close_Browser()"
});
formatter.result({
  "status": "skipped"
});
formatter.background({
  "name": "",
  "description": "",
  "keyword": "Background"
});
formatter.step({
  "name": "User Have To Launch The Facebook Application Through ChromeBrowser",
  "keyword": "Given "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Launch_The_Facebook_Application_Through_ChromeBrowser()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Maximize The Window",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Maximize_The_Window()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "To validate the login functionality with Invalid username and valid pwd",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@login"
    },
    {
      "name": "@regression"
    }
  ]
});
formatter.step({
  "name": "User Have To Enter The InValid UserName and valid Password",
  "rows": [
    {
      "cells": [
        "username",
        "ram123@gmail.com"
      ]
    },
    {
      "cells": [
        "password",
        "ram@123"
      ]
    }
  ],
  "keyword": "When "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Enter_The_InValid_UserName_and_valid_Password(DataTable)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Click The Login button",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Click_The_Login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Close Browser",
  "keyword": "Then "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Close_Browser()"
});
formatter.result({
  "status": "passed"
});
formatter.background({
  "name": "",
  "description": "",
  "keyword": "Background"
});
formatter.step({
  "name": "User Have To Launch The Facebook Application Through ChromeBrowser",
  "keyword": "Given "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Launch_The_Facebook_Application_Through_ChromeBrowser()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Maximize The Window",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Maximize_The_Window()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "To validate the login functionality with Invalid username and valid pwd",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@login"
    },
    {
      "name": "@formal"
    }
  ]
});
formatter.step({
  "name": "User Have To Enter The Valid UserName and valid Password",
  "rows": [
    {
      "cells": [
        "username",
        "password"
      ]
    },
    {
      "cells": [
        "sathish123@gmail.com",
        "sathis@123"
      ]
    },
    {
      "cells": [
        "sathya123@gmail.com",
        "sathya@123"
      ]
    },
    {
      "cells": [
        "Adhavan123@gmail.com",
        "adhavan@123"
      ]
    },
    {
      "cells": [
        "sudharsan123@gmail.com",
        "sudharsan@123"
      ]
    }
  ],
  "keyword": "When "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Enter_The_Valid_UserName_and_valid_Password(DataTable)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Click The Login button",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Click_The_Login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Close Browser",
  "keyword": "Then "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Close_Browser()"
});
formatter.result({
  "status": "passed"
});
formatter.uri("file:FbSignUp.feature");
formatter.feature({
  "name": "To Validate SignUp Functionality Of the Facebook Application",
  "description": "",
  "keyword": "Feature",
  "tags": [
    {
      "name": "@signup"
    }
  ]
});
formatter.scenario({
  "name": "To Validate The SignUp Functionality with Valid credentials",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@signup"
    }
  ]
});
formatter.step({
  "name": "User Have To Launch The Facebook Application Through ChromeBrowser",
  "keyword": "Given "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Launch_The_Facebook_Application_Through_ChromeBrowser()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Maximize The Window",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Maximize_The_Window()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user have to click the CreatNewAc button",
  "keyword": "When "
});
formatter.match({
  "location": "Stepdefinition.user_have_to_click_the_CreatNewAc_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Pass the Valid Credentials",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Pass_the_Valid_Credentials()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Click the SignUp button",
  "keyword": "And "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Click_the_SignUp_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "User Have To Close Browser",
  "keyword": "Then "
});
formatter.match({
  "location": "Stepdefinition.user_Have_To_Close_Browser()"
});
formatter.result({
  "status": "passed"
});
});