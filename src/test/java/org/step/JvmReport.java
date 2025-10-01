package org.step;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

import net.masterthought.cucumber.Configuration;
import net.masterthought.cucumber.ReportBuilder;

public class JvmReport {

	public static  void generateJvmReport(String jsonPath) {

		//1.Mention the target folder location - File
		File f = new File("C:\\Users\\Admin\\eclipse-workspace\\n\\Cucumber7PmBatch\\All Reports\\JVM Report");
		
		//2.Add details to the report using Configuration class
		Configuration c = new Configuration(f, "FACE BOOK APPLICATION");
		c.addClassifications("Emp Name : ", "ASIK");
		c.addClassifications("os:", "windows 11");
		
		//3.Add json file paths into List<String> 
		List l = new ArrayList();
		l.add(jsonPath);
		
		//Create object for ReportBuilder class and using the created object call generateReports() method.
		ReportBuilder r = new ReportBuilder(l, c);
		r.generateReports();
		
	}
	
}
