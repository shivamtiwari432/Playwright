# LEARNING PLAYWRIGHT USING JS

## VIDEO 1

--INTRODUCTION OF PLAYWRIGHT 
    -by microsoft
    -supports multiple used language 
    -mostly used browser
    -auto wait
    -different user at same time USER AND ADMIN  
    -various powerful tools for testing
--ITS DOCUMENTATION
--FEATURES 

## VIDEO 2
 
  # INSTALLATION
    - by node js >>>> make folder , open in vs code , install node ,use documentation to init playwright
    - by vs code extension
    - by npm js.com >>> use its documentation


## VIDEO 3

  # PLAYWRIGHT ARCHITECTURE 
    - client > connection > websocket = 2 way connections that is handshake with server >> others me after a request connection lost as http.

  # WEBSOCKET
    - WebSocket is a communication protocol that allows two-way communication between a client (browser) and a server over a single, long-lasting connection.
    -In simple words, WebSocket allows the browser and server to communicate with each other in real time without repeatedly sending HTTP requests

## VIDEO 4

-- 1ST TEST SCRIPT
-- npx playwright test OrangeHRM_Title.spec.js --headed

## VIDEO

-- various ways to run test script

# Run all tests
npx playwright test

# Run a single test
npx playwright test [name of test]

# Run a set of test files
npx playwright test [Test 1] [Test 2]

# Run files that contain specific words
npx playwright test [word]

# Run the test with the title
npx playwright test -g "Test Title"

# Run tests in headed mode
npx playwright test landing-page.spec.ts --headed

# Run tests on specific project / browser
npx playwright test landing-page.ts --project=chromium 
// worker= 3 for parallel execution


## VIDEO 6

# codegen  or codegen --help
   
     -used to auto record and autogenerate test script 
     -npx playwright codegen https://opensource-demo.orangehrmlive.com 
     -npx playwright test -g "OrangeHRM CODEGE" --headed
     -npx playwright codegen -o .\tests\PlayWrightCODEGEN.spec.js
     -npx playwright codegen --help 

--Playwright Codegen is a tool that automatically generates Playwright automation code based on your actions in a browser.
--You don't need to write every line of code manually. Simply perform actions in the browser, and Playwright generates the code for you.

## VIDEO 7

 # LOCATORS 
  Playwright Locators
    - Locators are the central piece of Playwright's auto-waiting and retry-ability. In a nutshell, locators represent a way to find element(s) on the page at any moment


 # WAYS TO FIND LOCATORS 

page.getByRole() | to locate by explicit and implicit accessibility attributes.
page.getByText() | to locate by text content.
page.getByLabel() | to locate a form control by associated label's text.
page.getByPlaceholder() | to locate an input by placeholder.
page.getByAltText() | to locate an element, usually image, by its text alternative.
page.getByTitle() | to locate an element by its title attribute.
page.getByTestId() | to locate an element based on its data-testid attribute (other attributes can be configured).

## VIDEO 8

 # CSS & XPATH 

--page.locator() | to locate by CSS & Xpath

    -Playwright supports CSS and XPath selectors, and auto-detects them if you omit css= or xpath= prefix

    -page.locator('xpath=//input[@placeholder="Username "]')
    -page locator('//input[@placeholder="Username"]')
 
## VIDEO 9

  # FILTERING LOCATORS
    -Filtering locators in Microsoft Playwright refers to the capability of selecting specific elements on a web page based on Filter.

     -Filter by text | Locators can be filtered by text with the locator.filter() method.

     -Filter by not having text | Locators can be filtered by not having text with the locator.filter() method.

     -Filter by child/descendant | Locators support an option to only select elements that have or have not a descendant matching another locator.

     -Filter by not having child/descendant | We can also filter by not having a matching element inside.

## VIDEO 10

  # TRACE VIEWER
    -Playwright Trace Viewer is a GUI tool that helps you explore recorded Playwright traces after the script has ran.
    -A Playwright trace is a file that records all of the actions that your code takes when it interacts with a web page. This includes things like opening a page, clicking on elements, filling out forms, and making network requests.

--Why Playwright Trace Viewer
    -To understand how your code is executing. The trace viewer can show you a timeline of all the actions that your code took, as well as the time it took to execute each action. This can help you identify bottlenecks or areas where your code could be optimized.

    -To debug problems with your code. If your code is not working as expected, the trace viewer can help you track down the problem. You can see exactly what your code was doing at the time of the error, and you can also see the network requests that were made.

    -npx playwright test -g "title" --headed --trace o
    -also internal file me bhi change explicitly for particular block or file

## VIDEO 11
  -UI Mode let's you explore, run and debug tests with a time travel experience complete with watch mode.

  -Filtering tests
  -Running your tests
  -Viewing test traces
  -Actions and metadata
  -Source, console, log and network
  -Attachments
  -Pop out and inspect the DOM
  -Timeline view
  -Pick locator
  -Watch mode

  -npx playwright test --ui















## VIDEO 12
## VIDEO 13
## VIDEO 14
## VIDEO 15
## VIDEO 16
## VIDEO 17
## VIDEO 18
## VIDEO 19
## VIDEO 20
## VIDEO 21
## VIDEO 22
## VIDEO 23
## VIDEO 24
## VIDEO 25