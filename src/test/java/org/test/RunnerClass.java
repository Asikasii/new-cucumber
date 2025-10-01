package org.test;

import org.junit.AfterClass;
import org.junit.runner.RunWith;
import org.step.JvmReport;

import io.cucumber.java.After;
import io.cucumber.junit.Cucumber;
import io.cucumber.junit.CucumberOptions;
import io.cucumber.junit.CucumberOptions.SnippetType;

@RunWith(Cucumber.class)
@CucumberOptions(features ="C:\\Users\\Admin\\eclipse-workspace\\n\\Cucumber7PmBatch\\src\\test\\resources\\Features",
glue = "org.step",dryRun = false,strict = true,plugin = {"pretty",
		"html:C:\\Users\\Admin\\eclipse-workspace\\n\\Cucumber7PmBatch\\All Reports\\HTML Report",
		"json:C:\\Users\\Admin\\eclipse-workspace\\n\\Cucumber7PmBatch\\All Reports\\JSon Report\\fb.json",
		"junit:C:\\Users\\Admin\\eclipse-workspace\\n\\Cucumber7PmBatch\\All Reports\\JUnit Report\\facebook.xml",
		"rerun:C:\\Users\\Admin\\eclipse-workspace\\n\\Cucumber7PmBatch\\Rerun\\face.txt"})
public class RunnerClass {

	@AfterClass
	public static void jvmReport() {
          JvmReport.generateJvmReport("C:\\Users\\Admin\\eclipse-workspace\\n\\Cucumber7PmBatch\\All Reports\\JSon Report\\fb.json");
	}
}
