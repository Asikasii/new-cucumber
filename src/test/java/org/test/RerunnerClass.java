package org.test;

import org.junit.AfterClass;
import org.junit.runner.RunWith;
import org.step.JvmReport;

import io.cucumber.junit.Cucumber;
import io.cucumber.junit.CucumberOptions;

@RunWith(Cucumber.class)
@CucumberOptions(features ="@Rerun\\face.txt",
glue = "org.step",plugin = {"rerun:C:\\Users\\Admin\\eclipse-workspace\\n\\Cucumber7PmBatch\\Rerun\\face.txt"})
public class RerunnerClass {
	
	@AfterClass
	public static void jvmReport() {
          JvmReport.generateJvmReport("C:\\Users\\Admin\\eclipse-workspace\\n\\Cucumber7PmBatch\\All Reports\\JSon Report\\fb.json");
	}
	
	
	
}
