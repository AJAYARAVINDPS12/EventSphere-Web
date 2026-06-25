package com.college.eventmanagement;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

import java.time.Duration;

import static org.junit.jupiter.api.Assertions.assertTrue;

public class SeleniumTest {

    private WebDriver driver;
    private final String baseUrl = "http://localhost:5173"; // Adjust if your frontend port is different

    @BeforeAll
    static void setupClass() {
        WebDriverManager.chromedriver().setup();
    }

    @BeforeEach
    void setupTest() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless"); // Run in headless mode for terminal execution
        driver = new ChromeDriver(options);
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }

    @AfterEach
    void teardown() {
        if (driver != null) {
            driver.quit();
        }
    }

    @Test
    public void testUserLoginPageLoad() {
        driver.get(baseUrl + "/user-login");
        
        // Verify we are on the login page
        String pageTitle = driver.getTitle();
        // Since titles might be empty or generic, let's look for specific elements
        WebElement loginTitle = driver.findElement(By.className("auth-title"));
        assertTrue(loginTitle.getText().contains("Welcome Back"), "Login page title should be visible");
        
        // Verify input fields are present
        WebElement emailInput = driver.findElement(By.name("email"));
        WebElement passwordInput = driver.findElement(By.name("password"));
        
        assertTrue(emailInput.isDisplayed());
        assertTrue(passwordInput.isDisplayed());
    }

    @Test
    public void testInvalidLoginErrorMessage() {
        driver.get(baseUrl + "/user-login");
        
        WebElement emailInput = driver.findElement(By.name("email"));
        WebElement passwordInput = driver.findElement(By.name("password"));
        WebElement submitBtn = driver.findElement(By.className("submit-btn"));
        
        emailInput.sendKeys("wrong@example.com");
        passwordInput.sendKeys("wrongpassword");
        submitBtn.click();
        
        // Wait for error message to appear
        WebElement errorMessage = driver.findElement(By.className("error-message"));
        String errorText = errorMessage.getText();
        System.out.println("Actual error message: " + errorText);
        
        // Check if it's one of the expected messages
        assertTrue(errorText.toLowerCase().contains("failed") || errorText.toLowerCase().contains("invalid") || errorText.toLowerCase().contains("check"), 
            "Error message should indicate failure. Actual: " + errorText);
    }
}
