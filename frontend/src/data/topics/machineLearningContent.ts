
const machineLearningContent = {
  title: "Machine Learning Engineer",
  description:
    "A comprehensive learning path covering artificial intelligence, Python, data analysis, statistics, machine learning algorithms, deep learning, and production ML systems.",
  emoji: "ðŸ¤–",
  prerequisites: [
    "Basic computer knowledge",
    "Basic mathematics",
    "No prior machine learning experience required",
  ],
  sections: [
    
      
{
  title: "Module 1: Introduction to AI, ML and the ML Engineer Role",

  content: `# 1.1 History and Evolution of Artificial Intelligence

Artificial Intelligence (AI) is a field of computer science focused on developing machines and software that can perform tasks normally associated with human intelligence.

These tasks include:
- Learning from experience.
- Understanding language.
- Recognizing images and speech.
- Solving problems.
- Making decisions.
- Identifying patterns.
- Generating new content.

### Important milestones in AI

**1943 â€“ Early artificial neurons**
Researchers Warren McCulloch and Walter Pitts proposed a mathematical model of artificial neurons.

**1950 â€“ Alan Turing**
Alan Turing introduced the idea of evaluating machine intelligence through what became known as the Turing Test.

**1956 â€“ Dartmouth Conference**
The term Artificial Intelligence became established as a research field.

**1980s â€“ Expert Systems**
Rule-based systems became popular for solving specialized problems.

**1990s â€“ Machine Learning Growth**
Statistical learning approaches became increasingly important. Computers began learning patterns from data rather than relying exclusively on manually written rules.

**2010s â€“ Deep Learning Revolution**
Neural networks achieved major improvements in image recognition, speech processing and natural language processing.

**2020s â€“ Generative AI**
Large language models and image-generation systems brought powerful generative capabilities to everyday applications.

### Why AI evolved

Traditional software follows instructions written by programmers. AI systems can learn patterns from examples and use those patterns to make predictions or generate outputs.

---

# 1.2 What Is Artificial Intelligence?

Artificial Intelligence is the broader field of building systems that perform tasks requiring intelligent behavior.

### Main categories of AI

**Narrow AI (ANI)**

Designed to perform specific tasks.

Examples:
- Face recognition.
- Email spam detection.
- Voice assistants.
- Product recommendations.
- Fraud detection.

Most AI applications used today belong to this category.

**Artificial General Intelligence (AGI)**

A hypothetical form of AI that could perform a broad range of intellectual tasks at a human-like level.

AGI has not been established as an achieved capability.

**Artificial Superintelligence (ASI)**

A hypothetical intelligence that would substantially exceed human intellectual capabilities.

### AI techniques

- Machine Learning
- Deep Learning
- Natural Language Processing
- Computer Vision
- Knowledge Representation
- Planning and Search
- Robotics

---

# 1.3 What Is Machine Learning?

Machine Learning (ML) is a branch of AI that enables computer systems to learn patterns from data and use those patterns to make predictions or decisions.

Instead of manually programming every rule, developers train algorithms using examples.

### Example: Email spam detection

Imagine a dataset containing thousands of emails.

Each email has information such as:
- Sender.
- Subject.
- Message content.
- Number of links.
- Known spam status.

The ML algorithm studies examples of spam and legitimate emails.

After training, it can estimate whether a new email is likely to be spam.

### Traditional programming versus machine learning

Traditional programming:

Input + Programmed Rules = Output

Machine Learning:

Input Data + Expected Results + Learning Algorithm = Trained Model

### How machine learning works

1. Collect relevant data.
2. Clean and prepare the dataset.
3. Select useful features.
4. Choose an algorithm.
5. Train the model.
6. Evaluate its performance.
7. Improve the model.
8. Deploy it.
9. Monitor its predictions.

---

# 1.4 Difference Between AI, ML, Deep Learning and Generative AI

These terms are related but do not mean the same thing.

**Artificial Intelligence:** The broad field of building intelligent systems.

**Machine Learning:** A subset of AI that learns patterns from data.

**Deep Learning:** A subset of ML that uses multi-layer neural networks.

**Generative AI:** AI systems designed to generate new content, such as text, images, audio, video or code. Many modern generative systems use deep learning.

### Example

- AI: A system that helps decide whether a transaction is suspicious.
- ML: A model trained on historical transactions to predict fraud.
- Deep Learning: A neural network analyzing complex transaction patterns.
- Generative AI: A system that generates a natural-language explanation of a fraud alert.

Remember: Not every AI system uses machine learning, and not every machine learning model uses deep learning.

---

# 1.5 Real-World Applications of AI and ML

AI and ML are used across many industries.

### Healthcare
- Medical image analysis.
- Patient risk prediction.
- Hospital resource planning.
- Drug discovery research.

### Banking and Finance
- Credit risk assessment.
- Fraud detection.
- Transaction monitoring.
- Customer support automation.

### Education
- Personalized learning recommendations.
- Automated assessment assistance.
- Intelligent tutoring systems.
- Learning analytics.

### Agriculture
- Crop yield prediction.
- Plant disease identification.
- Weather-based decision support.
- Soil analysis.

### Retail and E-commerce
- Product recommendations.
- Customer segmentation.
- Demand forecasting.
- Inventory optimization.

### Telecommunications
- Network traffic forecasting.
- Predictive maintenance.
- Network anomaly detection.
- Customer churn prediction.
- Automated network optimization.

### Transportation
- Traffic prediction.
- Route optimization.
- Predictive vehicle maintenance.
- Driver assistance systems.

---

# 1.6 Generative AI and Large Language Models

Generative AI refers to systems that create new content based on patterns learned from training data.

It can generate:
- Text and explanations.
- Computer programs.
- Images and illustrations.
- Audio and speech.
- Video.
- Summaries and translations.

### What is a Large Language Model?

A Large Language Model (LLM) is a machine learning model trained on large amounts of text and other language data.

LLMs learn statistical relationships between tokens and generate language based on the context provided.

Examples of applications:
- Conversational assistants.
- Code assistants.
- Document summarization.
- Translation.
- Question answering.
- Information extraction.

### What is a token?

A token is a unit of text processed by a language model. It may represent a word, part of a word, punctuation or another text unit.

### What is a prompt?

A prompt is the instruction or input supplied to a generative AI system.

Example:

"Explain supervised learning using a simple example from banking."

### Limitations of Generative AI

- May generate incorrect information.
- Can produce biased outputs.
- May misunderstand ambiguous instructions.
- Can expose confidential information if used improperly.
- May generate insecure code.
- Can produce fabricated references.
- Requires human review in important applications.

### Responsible use

Always verify important outputs, protect private data and follow organizational AI policies.

---

# 1.7 Essential Machine Learning Terminology

Understanding ML terminology is essential for working with datasets and algorithms.

**Dataset:** A collection of data used for analysis or model development.

**Sample / Record:** One individual observation in a dataset.

**Feature:** An input variable used by a model.

**Label / Target:** The outcome a supervised learning model attempts to predict.

**Algorithm:** A mathematical or computational procedure used to learn patterns.

**Model:** The learned representation produced after an algorithm is trained.

**Training:** The process of learning patterns from training data.

**Inference:** Using a trained model to produce an output for new input data.

**Prediction:** The output generated by a model.

**Parameter:** A value learned by a model during training.

**Hyperparameter:** A configuration value selected before or during model tuning.

**Epoch:** One complete pass through the training dataset.

**Loss Function:** A mathematical function that measures prediction error during training.

**Overfitting:** When a model learns training data too closely and performs poorly on unseen data.

**Underfitting:** When a model is too simple or insufficiently trained to capture important patterns.

**Generalization:** The ability of a model to perform well on new, unseen data.

**Feature Engineering:** Creating or transforming input variables to improve model performance.

### Example dataset

Consider a house-price prediction dataset.

| Area (sq. ft.) | Bedrooms | Price |
|---|---:|---:|
| 800 | 2 | 3000000 |
| 1200 | 3 | 4500000 |
| 1600 | 3 | 6000000 |
| 2000 | 4 | 7500000 |

Here:
- Area is a feature.
- Bedrooms is a feature.
- Price is the target.
- Each row is a sample.
- The trained model learns relationships between the features and price.

---

# 1.8 Reinforcement Learning from Human Feedback (RLHF)

Reinforcement Learning from Human Feedback (RLHF) is a technique used to help align AI model behavior with human preferences.

It combines machine learning techniques with feedback provided by people.

### Basic RLHF workflow

1. A language model is trained using an initial dataset.
2. The model generates multiple responses to example prompts.
3. Human reviewers evaluate or rank the responses.
4. A reward model learns to estimate human preferences.
5. The language model is further optimized using reward signals.
6. The resulting model is evaluated for quality and safety.

### Example

Prompt:

"Explain machine learning to a beginner."

Two possible answers are generated.

A human reviewer may prefer the answer that is:
- Accurate.
- Easy to understand.
- Relevant.
- Safe.
- Clearly structured.

The feedback helps the training process favor responses with similar qualities.

### Important distinction

RLHF is not the same as ordinary supervised learning. It uses human preference feedback to guide further model optimization.

RLHF also has limitations:
- Human judgments can be inconsistent.
- Reviewers may introduce bias.
- Reward models can be imperfect.
- Optimizing a reward signal does not guarantee truthfulness.

---

# 1.9 Roles and Responsibilities of an ML Engineer

A Machine Learning Engineer develops, tests, deploys and maintains systems that use machine learning models.

### Main responsibilities

**1. Data preparation**
- Collect data from relevant sources.
- Clean incomplete or incorrect records.
- Transform data into useful formats.

**2. Model development**
- Select appropriate algorithms.
- Train machine learning models.
- Tune model hyperparameters.

**3. Model evaluation**
- Measure accuracy and other performance metrics.
- Identify errors and model limitations.
- Test performance on unseen data.

**4. Software engineering**
- Develop reusable and maintainable code.
- Build APIs and data-processing systems.
- Integrate models with applications.

**5. Deployment**
- Package and deploy trained models.
- Configure production infrastructure.
- Automate model workflows.

**6. Monitoring**
- Track model performance.
- Detect changes in incoming data.
- Identify prediction quality problems.
- Retrain models when necessary.

### Important technical skills

- Python programming.
- SQL and database systems.
- Statistics and probability.
- Machine learning algorithms.
- NumPy and Pandas.
- Scikit-learn.
- TensorFlow or PyTorch.
- Git and software engineering.
- APIs and cloud platforms.
- Model deployment and monitoring.

### ML Engineer versus Data Scientist

A Data Scientist often focuses on analyzing data, discovering patterns, experimentation and building predictive models.

An ML Engineer often focuses on turning models into reliable, scalable software systems.

The responsibilities can overlap considerably depending on the organization.

---

# 1.10 Machine Learning in the Telecommunications Industry

Telecommunications companies generate large amounts of operational and customer data.

Machine learning can help improve network reliability, customer experience and operational efficiency.

### 1. Customer Churn Prediction

Customer churn occurs when a customer stops using a company's services.

ML models can identify customers who may be likely to leave.

Potential input features:
- Monthly bill.
- Data usage.
- Call frequency.
- Complaint history.
- Subscription duration.
- Service interruptions.

Possible business outcome:

The company can investigate service problems and offer appropriate retention support.

### 2. Network Traffic Forecasting

ML models can analyze historical network usage to estimate future traffic demand.

Applications:
- Capacity planning.
- Bandwidth allocation.
- Network resource management.

### 3. Predictive Maintenance

Models can analyze equipment performance and historical failure records to estimate the likelihood of equipment problems.

This can help maintenance teams prioritize inspections.

### 4. Fraud Detection

Models can identify unusual patterns in:
- SIM registration activity.
- Call records.
- Billing transactions.
- Account behavior.

Potential alerts must be reviewed through appropriate fraud investigation processes.

### 5. Network Anomaly Detection

ML systems can identify unusual network patterns that may indicate equipment faults, abnormal traffic or security incidents.

### Practical telecom case study

**Business problem:** A telecom operator wants to predict customer churn.

**Dataset features:**
- Customer ID.
- Monthly charges.
- Data usage.
- Call duration.
- Number of complaints.
- Contract type.
- Service interruption history.

**Target:** Whether a customer leaves the service.

**Possible workflow:**
1. Collect historical customer data.
2. Remove duplicate and invalid records.
3. Explore customer behavior.
4. Prepare features.
5. Train a classification model.
6. Evaluate using precision, recall, F1-score and ROC-AUC.
7. Deploy the model as a service.
8. Monitor predictions and business outcomes.

Important: A churn prediction is a risk estimate, not proof that a customer will leave.

---

# 1.11 Workplace Policies, Professional Ethics and Responsible AI

ML Engineers must build systems that are reliable, secure, fair and appropriate for their intended use.

### Data privacy

- Collect only necessary data.
- Follow applicable privacy laws.
- Avoid exposing personal information.
- Use appropriate access controls.
- Follow data retention policies.

### Information security

- Protect datasets and model files.
- Secure APIs and authentication.
- Avoid exposing credentials.
- Review third-party libraries.
- Protect production infrastructure.

### Fairness and bias

A model may produce unfair outcomes when training data contains historical or sampling biases.

Good practices:
- Inspect training data.
- Evaluate performance across relevant groups.
- Investigate unexpected differences.
- Document known limitations.

### Transparency and explainability

Document:
- Model purpose.
- Training dataset.
- Selected features.
- Evaluation results.
- Known limitations.
- Intended users.

### Quality assurance

- Write unit and integration tests.
- Validate data before training.
- Track model versions.
- Reproduce experiments.
- Monitor production behavior.
- Maintain technical documentation.

### Teamwork and communication

ML Engineers collaborate with:
- Data Scientists.
- Data Engineers.
- Software Engineers.
- DevOps and MLOps Engineers.
- Product Managers.
- Business stakeholders.
- Compliance and security teams.

### Professional responsibility

Never present an experimental model as a guaranteed solution. Communicate uncertainty, limitations and risks honestly.

---

# 1.12 Module 1 Practical Assessment

## Practical Task 1: Identify ML terminology

For a house-price prediction system, identify:
1. Two possible features.
2. The target variable.
3. One example of a training record.
4. What inference means.

## Practical Task 2: Identify an AI application

Choose one industry:
- Healthcare.
- Banking.
- Agriculture.
- Education.
- Telecommunications.

Describe:
1. The business problem.
2. The data needed.
3. A possible ML approach.
4. The expected business benefit.
5. One potential risk.

## Practical Task 3: Telecom churn prediction

Create a short project proposal for predicting telecom customer churn.

Include:
- Problem statement.
- Input features.
- Target variable.
- Proposed algorithm.
- Evaluation metrics.
- Deployment approach.
- Privacy and fairness considerations.

## Module 1 Knowledge Check

**Question 1:** Which field is a subset of Artificial Intelligence?

A. Database Management  
B. Machine Learning  
C. Web Development  
D. Operating Systems

**Question 2:** What is a feature in machine learning?

A. A model's final output only  
B. An input variable used by a model  
C. A programming language  
D. A database server

**Question 3:** What is overfitting?

A. A model performs well on training data but poorly on unseen data  
B. A model has no training data  
C. A model is always accurate  
D. A dataset has no features

**Question 4:** What does inference mean?

A. Collecting training data  
B. Writing documentation  
C. Using a trained model to generate an output  
D. Deleting a model

**Question 5:** What is the purpose of RLHF?

A. Compressing datasets  
B. Aligning model behavior using human preference feedback  
C. Increasing database storage  
D. Replacing all software testing

## Answer Key

1. B â€” Machine Learning.
2. B â€” An input variable used by a model.
3. A â€” Good training performance but poor unseen-data performance.
4. C â€” Using a trained model to generate an output.
5. B â€” Aligning model behavior using human preference feedback.

## Module 1 Completion Checklist

By the end of this module, you should be able to:
- Explain AI, ML, deep learning and generative AI.
- Describe important milestones in AI history.
- Understand fundamental ML terminology.
- Explain how RLHF works.
- Describe the responsibilities of an ML Engineer.
- Identify telecom industry applications.
- Recognize important privacy, security and ethical requirements.
- Propose a basic machine learning solution to a business problem.

**Next module:** Data Foundations and Microsoft Excel.`
  ,

  code: `# A simple example of a machine learning classification model

from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# Load an example dataset
iris = load_iris()
X = iris.data
y = iris.target

# Split data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Create and train the model
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)

# Make predictions
predictions = model.predict(X_test)

# Evaluate the model
accuracy = accuracy_score(y_test, predictions)

print("Model accuracy:", round(accuracy * 100, 2), "%")
print("First prediction:", iris.target_names[predictions[0]])`,

  language: "python",

  output: `Model accuracy: 100.0 %
First prediction: versicolor

Note: Exact results can depend on the dataset and library versions.`,

  tip: "Before moving to Module 2, make sure you can explain AI versus ML, features versus labels, training versus inference, and how an ML Engineer turns a business problem into a deployed solution."
},

   
{
  title: "Module 2: Data Foundations and Microsoft Excel",

  content: `# 2.1 Understanding Data

Data is a collection of facts, observations and measurements that can be processed to produce useful information.

Machine learning systems depend on data to discover patterns and make predictions.

### Types of data

**Structured Data**

Data organized into a predefined format, usually rows and columns.

Examples:
- Customer databases.
- Sales spreadsheets.
- Employee records.
- Financial transactions.

**Semi-structured Data**

Data that does not follow a rigid table structure but contains organizational elements such as keys, tags or metadata.

Examples:
- JSON documents.
- XML files.
- Application logs.
- Email messages.

**Unstructured Data**

Data without a predefined tabular structure.

Examples:
- Photographs.
- Videos.
- Audio recordings.
- PDF documents.
- Free-form text.

### Data types used in analysis

- Numerical: age, salary, temperature.
- Categorical: city, department, product type.
- Boolean: true or false.
- Date and time: purchase date, registration time.
- Text: customer comments and descriptions.

### Why data types matter

Choosing correct data types helps prevent calculation errors and makes analysis more reliable.

For example, a column containing dates should be recognized as dates rather than ordinary text.

---

# 2.2 Data Quality

Data quality describes how suitable data is for its intended purpose.

### Important dimensions

**Accuracy:** Values correctly represent real-world information.

**Completeness:** Required values are available.

**Consistency:** Data follows the same rules across records and systems.

**Validity:** Values follow defined formats and business rules.

**Uniqueness:** Duplicate records are identified and handled.

**Timeliness:** Data is sufficiently current for the intended analysis.

### Common data-quality problems

- Missing values.
- Duplicate records.
- Incorrect spelling.
- Invalid dates.
- Inconsistent units.
- Incorrect numerical values.
- Unexpected categories.

### Example

Suppose a customer dataset contains:
- Age = -5.
- Email = blank.
- Two identical customer records.
- Registration date = 35/15/2025.

These values require investigation before analysis.

### Data-cleaning workflow

1. Inspect the dataset.
2. Identify missing values.
3. Detect duplicates.
4. Validate data types.
5. Standardize formats.
6. Investigate outliers.
7. Apply appropriate corrections.
8. Document changes.
9. Validate the cleaned dataset.

Never change suspicious values without understanding their meaning.

---

# 2.3 Data Lifecycle

The data lifecycle describes the stages through which data passes.

### Stage 1: Data Collection

Collect information from:
- Surveys.
- Business applications.
- Sensors.
- Websites.
- Databases.
- APIs.
- Transaction systems.

### Stage 2: Data Storage

Store data in suitable systems:
- Excel workbooks.
- CSV files.
- Relational databases.
- Cloud storage.
- Data warehouses.

### Stage 3: Data Cleaning

Identify and handle errors, missing values, duplicates and inconsistent formats.

### Stage 4: Data Processing

Transform data into a useful structure.

### Stage 5: Data Analysis

Explore patterns, calculate statistics and answer business questions.

### Stage 6: Data Visualization

Present findings through charts, tables and dashboards.

### Stage 7: Reporting and Decision Making

Communicate insights to stakeholders and support business decisions.

### Stage 8: Archiving or Deletion

Retain or remove information according to organizational policies and applicable requirements.

---

# 2.4 Introduction to Microsoft Excel

Microsoft Excel is a spreadsheet application used to store, organize, calculate, analyze and visualize data.

### Important Excel terminology

**Workbook:** An Excel file containing one or more worksheets.

**Worksheet:** A spreadsheet within a workbook.

**Cell:** The intersection of a row and a column.

**Cell Reference:** The address of a cell, such as A1 or C5.

**Range:** A group of cells, such as A1:A10.

**Row:** A horizontal group of cells.

**Column:** A vertical group of cells.

**Formula:** An expression used to perform calculations.

**Function:** A predefined formula that performs a specific operation.

### Excel interface

Important areas include:
- Title Bar.
- Ribbon.
- Formula Bar.
- Name Box.
- Worksheet Area.
- Sheet Tabs.
- Status Bar.

### Workbook management

Learn to:
- Create workbooks.
- Open and save files.
- Rename worksheets.
- Insert and delete worksheets.
- Move and copy worksheets.
- Freeze panes.
- Adjust row heights and column widths.
- Use Find and Replace.

### Common Excel file formats

- .xlsx â€“ Standard Excel workbook.
- .xls â€“ Older Excel workbook format.
- .csv â€“ Comma-separated values.
- .xlsm â€“ Excel macro-enabled workbook.

---

# 2.5 Sorting, Filtering and Formatting

### Sorting

Sorting organizes records according to selected values.

Examples:
- Sort sales from highest to lowest.
- Sort customers alphabetically.
- Sort dates from oldest to newest.

### Filtering

Filtering displays only records that satisfy selected conditions.

Examples:
- Display customers from Mumbai.
- Show sales greater than 10,000.
- Display transactions from a particular month.

### Formatting

Formatting improves readability and presentation.

Learn:
- Font formatting.
- Cell colors.
- Borders.
- Number formats.
- Currency formats.
- Percentage formats.
- Date formats.
- Alignment.
- Wrap Text.
- Merge Cells.

### Relative and absolute references

Relative reference:

A1 changes when a formula is copied.

Absolute reference:

$A$1 remains fixed when a formula is copied.

Mixed reference:

$A1 fixes the column, while A$1 fixes the row.

Example:

=A2*$B$1

This is useful when multiplying multiple sales values by a fixed tax rate.

---

# 2.6 Basic Mathematical and Statistical Functions

Excel functions help perform calculations without manually processing every record.

Assume sales values are stored in B2:B10.

**SUM**

Adds values.

=SUM(B2:B10)

**COUNT**

Counts cells containing numbers.

=COUNT(B2:B10)

**COUNTA**

Counts non-empty cells.

=COUNTA(B2:B10)

**MIN**

Returns the smallest value.

=MIN(B2:B10)

**MAX**

Returns the largest value.

=MAX(B2:B10)

**AVERAGE**

Calculates the arithmetic mean.

=AVERAGE(B2:B10)

### Other useful functions

**ROUND**

=ROUND(B2,2)

Rounds a number to two decimal places.

**MEDIAN**

=MEDIAN(B2:B10)

Returns the middle value.

**LARGE**

=LARGE(B2:B10,2)

Returns the second-largest value.

**SMALL**

=SMALL(B2:B10,2)

Returns the second-smallest value.

**COUNTBLANK**

=COUNTBLANK(B2:B10)

Counts blank cells.

### Practical application

Use these functions to calculate:
- Total revenue.
- Average order value.
- Highest sale.
- Lowest sale.
- Number of transactions.

---

# 2.7 Logical Functions: IF and Nested IF

The IF function checks a condition and returns one result when true and another when false.

### Syntax

=IF(logical_test,value_if_true,value_if_false)

### Example 1: Pass or Fail

=IF(B2>=50,"Pass","Fail")

If the score is at least 50, the result is Pass.

Otherwise, the result is Fail.

### Example 2: Sales performance

=IF(B2>=100000,"High",IF(B2>=50000,"Medium","Low"))

This formula assigns:
- High when sales are at least 100000.
- Medium when sales are at least 50000.
- Low otherwise.

### Example 3: Multiple conditions

Use AND when all conditions must be true.

=IF(AND(B2>=50,C2="Present"),"Eligible","Not Eligible")

Use OR when at least one condition must be true.

=IF(OR(B2>=90,C2="Approved"),"Selected","Not Selected")

### Practical exercise

Create a result column that classifies student marks:
- 90 and above: Excellent.
- 75â€“89: Very Good.
- 50â€“74: Pass.
- Below 50: Fail.

---

# 2.8 Conditional Calculations: SUMIF and COUNTIF

These functions calculate results based on specified conditions.

### SUMIF

Adds values that satisfy a condition.

Syntax:

=SUMIF(range,criteria,sum_range)

Example:

=SUMIF(A2:A100,"North",B2:B100)

Adds sales from the North region.

### COUNTIF

Counts cells matching a condition.

Syntax:

=COUNTIF(range,criteria)

Example:

=COUNTIF(A2:A100,"North")

Counts the number of North-region records.

### SUMIFS

Adds values that satisfy multiple conditions.

Example:

=SUMIFS(C2:C100,A2:A100,"North",B2:B100,"Laptop")

Adds sales for laptops in the North region.

### COUNTIFS

Counts records satisfying multiple conditions.

Example:

=COUNTIFS(A2:A100,"North",B2:B100,"Laptop")

Counts laptop records in the North region.

### AVERAGEIF

Calculates an average based on a condition.

=AVERAGEIF(A2:A100,"North",C2:C100)

### Practical application

A sales manager can calculate:
- Total sales by region.
- Number of orders by product.
- Average revenue by salesperson.
- Number of transactions above a specified amount.

---

# 2.9 Lookup Functions

Lookup functions retrieve information from tables.

### VLOOKUP

Searches for a value in the first column of a table and returns information from another column.

Syntax:

=VLOOKUP(lookup_value,table_array,col_index_num,FALSE)

Example:

=VLOOKUP(E2,A2:C100,3,FALSE)

Searches for the value in E2 in the first column of A2:C100 and returns the corresponding value from the third column.

### HLOOKUP

Searches horizontally across the first row.

Example:

=HLOOKUP(B1,A1:F5,3,FALSE)

### XLOOKUP

A more flexible lookup function available in modern Excel versions.

Syntax:

=XLOOKUP(lookup_value,lookup_array,return_array,if_not_found)

Example:

=XLOOKUP(E2,A2:A100,C2:C100,"Not found")

### Important differences

- VLOOKUP searches vertically.
- HLOOKUP searches horizontally.
- XLOOKUP supports separate lookup and return ranges.
- XLOOKUP can search in either direction.

### Common lookup errors

- #N/A: No matching value found.
- #REF!: Invalid reference.
- #VALUE!: Invalid argument or data type.
- Incorrect matches caused by wrong lookup settings.

---

# 2.10 Text Functions and Data Cleaning

Text functions help standardize and transform text values.

### LEFT

=LEFT(A2,3)

Returns the first three characters.

### RIGHT

=RIGHT(A2,4)

Returns the last four characters.

### MID

=MID(A2,2,5)

Extracts five characters beginning at position two.

### LEN

=LEN(A2)

Returns the number of characters.

### TRIM

=TRIM(A2)

Removes unnecessary spaces between words and at the beginning or end.

### UPPER

=UPPER(A2)

Converts text to uppercase.

### LOWER

=LOWER(A2)

Converts text to lowercase.

### PROPER

=PROPER(A2)

Capitalizes the first letter of each word.

### CONCAT

=CONCAT(A2,B2)

Combines text.

### TEXTJOIN

=TEXTJOIN(", ",TRUE,A2:A5)

Joins text values using a delimiter.

### SUBSTITUTE

=SUBSTITUTE(A2,"Old","New")

Replaces matching text.

### CLEAN

=CLEAN(A2)

Removes certain non-printable characters.

### Removing duplicates

Use Data > Remove Duplicates.

Always preserve a backup before deleting records.

### Find and Replace

Use Ctrl + H to replace repeated incorrect values.

---

# 2.11 Data Validation and Dropdown Lists

Data Validation controls the type of information entered into a cell.

### Common validation options

- Whole Number.
- Decimal.
- List.
- Date.
- Time.
- Text Length.
- Custom Formula.

### Creating a dropdown list

1. Select the target cells.
2. Open the Data tab.
3. Select Data Validation.
4. Choose List.
5. Enter permitted values or select a source range.
6. Confirm the settings.

Example dropdown values:

North, South, East, West

### Benefits

- Reduces inconsistent entries.
- Improves data quality.
- Makes forms easier to use.
- Supports standardized reporting.

### Custom validation

A custom formula can validate entries according to business rules.

For example:

=COUNTIF($A$2:$A$100,A2)=1

This can be used to check whether a value occurs only once in a specified range.

---

# 2.12 Pivot Tables and Pivot Charts

Pivot Tables summarize large datasets without writing complex formulas.

### Example dataset

A sales dataset contains:
- Date.
- Region.
- Product.
- Salesperson.
- Quantity.
- Revenue.

A Pivot Table can summarize total revenue by region and product.

### Creating a Pivot Table

1. Select the dataset.
2. Open Insert.
3. Choose PivotTable.
4. Select the destination.
5. Drag fields into the appropriate areas.

### Pivot Table areas

**Rows:** Categories displayed vertically.

**Columns:** Categories displayed horizontally.

**Values:** Numbers summarized using Sum, Count, Average and other calculations.

**Filters:** Conditions used to filter the report.

### Example analysis

Rows: Region

Columns: Product

Values: Sum of Revenue

The resulting report shows revenue for each product in every region.

### Pivot Charts

Pivot Charts visualize summarized Pivot Table results.

Common chart types:
- Column chart.
- Bar chart.
- Line chart.
- Pie chart.

### Slicers

Slicers provide interactive buttons to filter Pivot Tables.

### Refreshing data

When the source dataset changes, refresh the Pivot Table to update its calculations.

---

# 2.13 Interactive Excel Dashboards

An Excel dashboard displays important business information in a single view.

### Typical dashboard components

- Total revenue.
- Total orders.
- Average order value.
- Sales by region.
- Monthly revenue trends.
- Best-selling products.
- Performance by salesperson.

### Dashboard development process

1. Define the business questions.
2. Clean and organize the dataset.
3. Create summary calculations.
4. Build Pivot Tables.
5. Insert charts.
6. Add slicers.
7. Arrange charts and summary cards.
8. Apply consistent formatting.
9. Validate the results.

### Example Key Performance Indicators (KPIs)

**Total Revenue**

=SUM(F2:F100)

**Total Orders**

=COUNTA(A2:A100)

**Average Revenue**

=AVERAGE(F2:F100)

### Dashboard design principles

- Keep the layout simple.
- Use clear titles.
- Avoid unnecessary decoration.
- Choose suitable chart types.
- Use consistent number formats.
- Highlight important findings.
- Make filters easy to understand.

---

# 2.14 What-If Analysis and Optimization

What-if analysis evaluates how changing input values affects calculated results.

### Goal Seek

Goal Seek finds an input value needed to achieve a specified formula result.

Example:

You want to determine the sales quantity required to reach a revenue target.

Steps:
1. Create a formula for total revenue.
2. Open Data > What-If Analysis.
3. Select Goal Seek.
4. Set the target cell.
5. Enter the desired value.
6. Select the changing input cell.

### Data Tables

Data Tables show how different input values affect a formula.

Types:
- One-variable Data Table.
- Two-variable Data Table.

Example:

Calculate profit under different combinations of product price and sales quantity.

### Scenario Manager

Scenario Manager stores alternative sets of input values.

Examples:
- Best-case scenario.
- Expected scenario.
- Worst-case scenario.

### Solver

Solver finds an optimal solution while satisfying specified constraints.

Example:

A business wants to maximize profit while staying within a limited production budget.

Solver can optimize decision variables subject to constraints.

Note: Solver is an Excel add-in and may require activation.

---

# 2.15 Conditional Formatting

Conditional Formatting changes cell appearance according to rules.

### Common formatting options

- Highlight Cell Rules.
- Top/Bottom Rules.
- Data Bars.
- Color Scales.
- Icon Sets.
- Formula-based formatting.

### Examples

Highlight sales above 100000.

Highlight duplicate customer IDs.

Display a color scale for student marks.

Use data bars to compare product revenue.

### Formula-based formatting

Example:

=$B2>100000

This can highlight rows where the value in column B exceeds 100000.

### Business applications

- Identify poor sales performance.
- Highlight overdue payments.
- Detect unusual values.
- Identify high-performing products.
- Review incomplete records.

---

# 2.16 Practical Project: Sales Data Analysis Dashboard

## Project Objective

Create an Excel dashboard to help a sales manager understand business performance.

### Sample dataset

| Order ID | Region | Product | Quantity | Unit Price |
|---|---|---|---:|---:|
| 1001 | North | Laptop | 2 | 50000 |
| 1002 | South | Mobile | 3 | 20000 |
| 1003 | East | Tablet | 2 | 15000 |
| 1004 | West | Laptop | 1 | 50000 |
| 1005 | North | Mobile | 4 | 20000 |
| 1006 | South | Tablet | 3 | 15000 |
| 1007 | East | Laptop | 2 | 50000 |
| 1008 | West | Mobile | 5 | 20000 |

### Step 1: Create a Revenue column

Add a column named Revenue.

Formula:

=D2*E2

Copy the formula down for every order.

### Step 2: Calculate KPIs

Total Revenue:

=SUM(F2:F9)

Total Orders:

=COUNTA(A2:A9)

Average Order Revenue:

=AVERAGE(F2:F9)

Highest Revenue:

=MAX(F2:F9)

### Step 3: Analyze regions

Create a Pivot Table with:
- Rows: Region.
- Values: Sum of Revenue.

### Step 4: Analyze products

Create another Pivot Table with:
- Rows: Product.
- Values: Sum of Revenue.

### Step 5: Create visualizations

Create:
- Revenue by region chart.
- Revenue by product chart.
- KPI summary cards.

### Step 6: Add interactivity

Add slicers for:
- Region.
- Product.

### Step 7: Validate the dashboard

Check:
- Revenue calculations.
- Order counts.
- Pivot Table totals.
- Chart labels.
- Filter behavior.

### Expected results

- Total Revenue: 405000
- Total Orders: 8
- Average Order Revenue: 50625
- Highest Order Revenue: 100000

### Final Deliverable

A working Excel sales dashboard with summary KPIs, Pivot Tables, charts and interactive filters.

---

# 2.17 Module 2 Knowledge Check

**Question 1:** Which type of data is organized in rows and columns?

A. Unstructured  
B. Structured  
C. Audio  
D. Video

**Question 2:** Which Excel function adds values?

A. COUNT  
B. SUM  
C. MIN  
D. LEN

**Question 3:** Which function performs a conditional calculation?

A. SUMIF  
B. UPPER  
C. LEFT  
D. TRIM

**Question 4:** Which function searches horizontally?

A. VLOOKUP  
B. XLOOKUP  
C. HLOOKUP  
D. COUNTIF

**Question 5:** What is the purpose of a Pivot Table?

A. Write Python programs  
B. Summarize and analyze data  
C. Delete a workbook  
D. Encrypt a spreadsheet

**Question 6:** Which Excel feature restricts allowed cell entries?

A. Conditional Formatting  
B. Data Validation  
C. Goal Seek  
D. Find and Replace

**Question 7:** Which tool finds an input needed to reach a target formula result?

A. Solver  
B. Pivot Chart  
C. Goal Seek  
D. Text to Columns

**Question 8:** What is the purpose of a slicer?

A. Format numbers  
B. Interactively filter data  
C. Remove duplicates  
D. Calculate averages

## Answer Key

1. B â€” Structured data.
2. B â€” SUM.
3. A â€” SUMIF.
4. C â€” HLOOKUP.
5. B â€” Summarize and analyze data.
6. B â€” Data Validation.
7. C â€” Goal Seek.
8. B â€” Interactively filter data.

## Module 2 Completion Checklist

By the end of this module, you should be able to:

- Explain different types of data.
- Identify data quality problems.
- Describe the data lifecycle.
- Manage Excel workbooks and worksheets.
- Sort, filter and format datasets.
- Use mathematical and logical functions.
- Apply conditional calculations.
- Use lookup and text functions.
- Clean and validate data.
- Build Pivot Tables and Pivot Charts.
- Create interactive dashboards.
- Perform what-if analysis.
- Apply conditional formatting.
- Complete a practical sales analysis project.

**Next module:** Python Programming Foundations.`
  ,

  code: `# Sample sales data analysis using Python

import pandas as pd

data = {
    "Order_ID": [1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008],
    "Region": [
        "North", "South", "East", "West",
        "North", "South", "East", "West"
    ],
    "Product": [
        "Laptop", "Mobile", "Tablet", "Laptop",
        "Mobile", "Tablet", "Laptop", "Mobile"
    ],
    "Quantity": [2, 3, 2, 1, 4, 3, 2, 5],
    "Unit_Price": [50000, 20000, 15000, 50000,
                   20000, 15000, 50000, 20000]
}

df = pd.DataFrame(data)

df["Revenue"] = df["Quantity"] * df["Unit_Price"]

print("Total Revenue:", df["Revenue"].sum())
print("Total Orders:", len(df))
print("Average Order Revenue:", df["Revenue"].mean())
print("Highest Order Revenue:", df["Revenue"].max())

print("\\nRevenue by Region:")
print(df.groupby("Region")["Revenue"].sum())

print("\\nRevenue by Product:")
print(df.groupby("Product")["Revenue"].sum())`,

  language: "python",

  output: `Total Revenue: 405000
Total Orders: 8
Average Order Revenue: 50625.0
Highest Order Revenue: 100000

Revenue by Region:
East     130000
North    180000
South     85000
West     100000

Revenue by Product:
Laptop    200000
Mobile    180000
Tablet     45000`,

  tip: "Practice the Excel formulas directly in Microsoft Excel or LibreOffice Calc. The Python example demonstrates how the same dataset can later be analyzed using Pandas."
},

   
{
  title: "3. Python Programming Foundations",
  content: `
# Module 3: Python Programming Foundations

## 3.1 Introduction to Python

Python is a high-level, general-purpose programming language known for its readable syntax and extensive ecosystem. It is widely used in automation, web development, data analysis, artificial intelligence, and machine learning.

### Why Python is important for Machine Learning Engineers

- Simple and readable syntax.
- Large ecosystem of libraries.
- Strong support for data processing and visualization.
- Integration with machine learning frameworks.
- Large developer community.

### Common applications

- Data analysis: Pandas and NumPy.
- Machine learning: Scikit-learn.
- Deep learning: TensorFlow and PyTorch.
- Visualization: Matplotlib and Seaborn.
- Automation: scripts and data pipelines.

## 3.2 Installing Python and Setting Up the Environment

You can write and execute Python using:

- Python from python.org.
- Visual Studio Code.
- Jupyter Notebook.
- Google Colab.
- Anaconda.

### Installing common libraries

Run the following command in your terminal:

\`\`\`bash
python -m pip install numpy pandas matplotlib seaborn scikit-learn jupyter
\`\`\`

On systems where Python is available as python3, use:

\`\`\`bash
python3 -m pip install numpy pandas matplotlib seaborn scikit-learn jupyter
\`\`\`

### Starting Jupyter Notebook

\`\`\`bash
jupyter notebook
\`\`\`

Google Colab is another option that runs notebooks in a browser without requiring a local Python installation.

## 3.3 Your First Python Program

Python programs can be written in a .py file or notebook cell.

\`\`\`python
print("Hello, Machine Learning!")
print("Welcome to Python Programming")
\`\`\`

Output:

\`\`\`text
Hello, Machine Learning!
Welcome to Python Programming
\`\`\`

The print() function displays information on the screen. Python uses indentation to define code blocks.

## 3.4 Variables and Naming Rules

A variable stores a value that can be used later.

\`\`\`python
student_name = "Aarav"
age = 22
course = "Machine Learning"
is_enrolled = True

print(student_name)
print(age)
print(course)
print(is_enrolled)
\`\`\`

Output:

\`\`\`text
Aarav
22
Machine Learning
True
\`\`\`

### Naming rules

- Names can contain letters, digits, and underscores.
- Names cannot begin with a digit.
- Python keywords cannot be used as variable names.
- Variable names are case-sensitive.
- Prefer meaningful names such as total_revenue or model_accuracy.

Python conventionally uses snake_case for variable and function names.

## 3.5 Python Data Types

Common built-in data types include:

| Type | Description | Example |
|---|---|---|
| int | Whole numbers | 25 |
| float | Decimal numbers | 3.14 |
| str | Text | "Python" |
| bool | True or False | True |
| list | Ordered, mutable collection | [1, 2, 3] |
| tuple | Ordered, immutable collection | (1, 2) |
| set | Unique elements | {1, 2, 3} |
| dict | Key-value pairs | {"name": "Aarav"} |
| NoneType | Absence of a value | None |

### Checking data types

\`\`\`python
age = 22
height = 5.8
name = "Aarav"
is_student = True

print(type(age))
print(type(height))
print(type(name))
print(type(is_student))
\`\`\`

Output:

\`\`\`text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
\`\`\`

## 3.6 Type Conversion and Casting

Type conversion changes a value from one data type to another.

Common functions:

- int(): converts compatible values to integers.
- float(): converts compatible values to floating-point numbers.
- str(): converts a value to a string.
- bool(): converts a value to a Boolean.

\`\`\`python
quantity = "5"
price = 120.50

quantity = int(quantity)
total = quantity * price

print(quantity)
print(total)
print(str(total))
\`\`\`

Output:

\`\`\`text
5
602.5
602.5
\`\`\`

Invalid conversions can raise ValueError. Always validate external input before converting it.

## 3.7 Operators in Python

### Arithmetic operators

| Operator | Meaning |
|---|---|
| + | Addition |
| - | Subtraction |
| * | Multiplication |
| / | Division |
| // | Floor division |
| % | Modulus |
| ** | Exponentiation |

\`\`\`python
a = 10
b = 3

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a // b)
print(a % b)
print(a ** b)
\`\`\`

Output:

\`\`\`text
13
7
30
3.3333333333333335
3
1
1000
\`\`\`

### Comparison operators

==, !=, >, <, >=, <= compare values and return Boolean results.

### Logical operators

- and: True when both conditions are true.
- or: True when at least one condition is true.
- not: Reverses a Boolean result.

### Assignment operators

Examples include =, +=, -=, *=, and /=.

### Membership and identity

- in and not in check membership.
- is and is not check object identity, not ordinary value equality.

## 3.8 Conditional Statements

Conditional statements allow a program to make decisions.

### if statement

\`\`\`python
accuracy = 0.92

if accuracy >= 0.90:
    print("Model performance is strong")
\`\`\`

Output:

\`\`\`text
Model performance is strong
\`\`\`

### if-else statement

\`\`\`python
score = 65

if score >= 50:
    print("Pass")
else:
    print("Fail")
\`\`\`

Output:

\`\`\`text
Pass
\`\`\`

### if-elif-else statement

\`\`\`python
accuracy = 0.82

if accuracy >= 0.90:
    print("Excellent")
elif accuracy >= 0.75:
    print("Good")
else:
    print("Needs improvement")
\`\`\`

Output:

\`\`\`text
Good
\`\`\`

### Nested conditions

Conditions can be placed inside other conditions. Use nesting only when it improves readability.

## 3.9 Loops and Iteration

Loops execute a block of code repeatedly.

### for loop

\`\`\`python
for number in range(1, 6):
    print(number)
\`\`\`

Output:

\`\`\`text
1
2
3
4
5
\`\`\`

### while loop

\`\`\`python
count = 1

while count <= 3:
    print(count)
    count += 1
\`\`\`

Output:

\`\`\`text
1
2
3
\`\`\`

### Loop control statements

- break: exits the loop.
- continue: skips to the next iteration.
- pass: acts as a placeholder.

### enumerate() and zip()

enumerate() provides an index and item while iterating. zip() iterates over multiple collections together.

\`\`\`python
crops = ["Rice", "Wheat", "Maize"]
yields = [4.2, 3.8, 5.1]

for crop, yield_value in zip(crops, yields):
    print(crop, yield_value)
\`\`\`

Output:

\`\`\`text
Rice 4.2
Wheat 3.8
Maize 5.1
\`\`\`

## 3.10 Functions

A function is a reusable block of code that performs a particular task.

### Defining and calling functions

\`\`\`python
def greet(name):
    return f"Hello, {name}!"

message = greet("Aarav")
print(message)
\`\`\`

Output:

\`\`\`text
Hello, Aarav!
\`\`\`

### Parameters and arguments

Parameters are variables in a function definition. Arguments are the actual values passed when calling the function.

### Default arguments

\`\`\`python
def calculate_total(price, quantity=1):
    return price * quantity

print(calculate_total(100))
print(calculate_total(100, 3))
\`\`\`

Output:

\`\`\`text
100
300
\`\`\`

### Keyword and variable-length arguments

Python supports keyword arguments, *args for variable positional arguments, and **kwargs for variable keyword arguments.

### Lambda functions

\`\`\`python
square = lambda number: number ** 2
print(square(5))
\`\`\`

Output:

\`\`\`text
25
\`\`\`

## 3.11 Scope and Lifetime of Variables

Scope describes where a variable can be accessed.

- Local scope: inside a function.
- Enclosing scope: inside an enclosing function.
- Global scope: defined at module level.
- Built-in scope: names provided by Python.

Python follows the LEGB lookup rule: Local, Enclosing, Global, Built-in.

\`\`\`python
learning_path = "Machine Learning"

def show_path():
    topic = "Python"
    print(learning_path)
    print(topic)

show_path()
\`\`\`

Output:

\`\`\`text
Machine Learning
Python
\`\`\`

Avoid unnecessary global variables because they can make programs harder to test and maintain.

## 3.12 Modules and Packages

A module is a Python file containing reusable code. A package organizes related modules.

### Importing modules

\`\`\`python
import math

print(math.sqrt(25))
print(math.pi)
\`\`\`

Output:

\`\`\`text
5.0
3.141592653589793
\`\`\`

### Importing selected functions

\`\`\`python
from math import factorial

print(factorial(5))
\`\`\`

Output:

\`\`\`text
120
\`\`\`

Common modules include math, random, statistics, datetime, os, pathlib, json, and re.

Use pip to install third-party packages, and use virtual environments to isolate project dependencies.

## 3.13 Lists

A list is an ordered and mutable collection.

\`\`\`python
crops = ["Rice", "Wheat", "Maize"]

print(crops[0])

crops.append("Cotton")
crops.remove("Wheat")

print(crops)
print(len(crops))
\`\`\`

Output:

\`\`\`text
Rice
['Rice', 'Maize', 'Cotton']
3
\`\`\`

Important operations include:

- append() and extend()
- insert() and remove()
- pop() and clear()
- sort() and reverse()
- len() and count()

### List slicing

\`\`\`python
values = [10, 20, 30, 40, 50]

print(values[1:4])
print(values[:3])
print(values[-2:])
\`\`\`

Output:

\`\`\`text
[20, 30, 40]
[10, 20, 30]
[40, 50]
\`\`\`

### List comprehensions

\`\`\`python
numbers = [1, 2, 3, 4, 5]
squares = [number ** 2 for number in numbers]

print(squares)
\`\`\`

Output:

\`\`\`text
[1, 4, 9, 16, 25]
\`\`\`

## 3.14 Tuples and Sets

### Tuples

Tuples are ordered and immutable collections.

\`\`\`python
coordinates = (18.52, 73.85)

print(coordinates[0])
print(len(coordinates))
\`\`\`

Output:

\`\`\`text
18.52
2
\`\`\`

Tuples are useful for fixed collections of values.

### Sets

Sets store unique elements and support mathematical set operations.

\`\`\`python
regions = {"North", "South", "North", "East"}

print(sorted(regions))
\`\`\`

Output:

\`\`\`text
['East', 'North', 'South']
\`\`\`

### Set operations

- union(): combines elements.
- intersection(): finds common elements.
- difference(): finds elements in one set but not another.
- symmetric_difference(): finds elements present in either set but not both.

## 3.15 Dictionaries

A dictionary stores information as key-value pairs.

\`\`\`python
student = {
    "name": "Aarav",
    "age": 22,
    "course": "Machine Learning"
}

print(student["name"])
print(student.get("course"))

student["score"] = 92
print(student)
\`\`\`

Output:

\`\`\`text
Aarav
Machine Learning
{'name': 'Aarav', 'age': 22, 'course': 'Machine Learning', 'score': 92}
\`\`\`

Important methods include keys(), values(), items(), get(), update(), pop(), and setdefault().

Dictionaries are useful for representing structured records and configuration settings.

## 3.16 Strings and String Manipulation

Strings represent text and are immutable.

\`\`\`python
text_value = "  machine learning engineer  "

cleaned = text_value.strip()

print(cleaned)
print(cleaned.upper())
print(cleaned.title())
print(cleaned.replace("engineer", "developer"))
print(len(cleaned))
\`\`\`

Output:

\`\`\`text
machine learning engineer
MACHINE LEARNING ENGINEER
Machine Learning Engineer
machine learning developer
26
\`\`\`

Useful methods include:

- strip(), lstrip(), rstrip()
- lower(), upper(), title(), capitalize()
- split() and join()
- replace() and find()
- startswith() and endswith()

### String formatting

\`\`\`python
crop = "Rice"
yield_value = 4.5

print(f"The predicted yield for {crop} is {yield_value} tonnes per hectare.")
\`\`\`

Output:

\`\`\`text
The predicted yield for Rice is 4.5 tonnes per hectare.
\`\`\`

## 3.17 Regular Expressions (Regex)

Regular expressions are patterns used to search, validate, and extract text.

Python provides regular expression support through the re module.

Common patterns:

- \\\\d: digit.
- \\\\w: word character.
- \\\\s: whitespace.
- +: one or more occurrences.
- *: zero or more occurrences.
- ^: beginning of a string.
- $: end of a string.

\`\`\`python
import re

text_value = "Order ID: 12345"

match = re.search(r"\\d+", text_value)

if match:
    print(match.group())
\`\`\`

Output:

\`\`\`text
12345
\`\`\`

Important functions include search(), match(), fullmatch(), findall(), sub(), and split().

Regex is useful for extracting identifiers, validating input formats, and cleaning text. It should not replace proper validation for complex formats such as email addresses.

## 3.18 File Handling

Python can read from and write to files.

### Writing and reading a text file

\`\`\`python
with open("sample.txt", "w", encoding="utf-8") as file:
    file.write("Welcome to Machine Learning")

with open("sample.txt", "r", encoding="utf-8") as file:
    content = file.read()

print(content)
\`\`\`

Output:

\`\`\`text
Welcome to Machine Learning
\`\`\`

The with statement automatically closes the file when the block finishes.

### File modes

- r: read.
- w: write and replace existing content.
- a: append.
- x: create a new file.
- b: binary mode.
- t: text mode.

### Working with CSV files

\`\`\`python
import csv

rows = [
    ["Crop", "Yield"],
    ["Rice", 4.5],
    ["Wheat", 3.8]
]

with open("crop_yields.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerows(rows)

with open("crop_yields.csv", "r", encoding="utf-8") as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)
\`\`\`

Output:

\`\`\`text
['Crop', 'Yield']
['Rice', '4.5']
['Wheat', '3.8']
\`\`\`

### JSON files

Python's json module supports structured data exchange through json.dump(), json.load(), json.dumps(), and json.loads().

## 3.19 Exception Handling and Debugging

Exceptions are runtime errors that can interrupt a program.

### try-except

\`\`\`python
try:
    number = int("abc")
    print(number)
except ValueError:
    print("Please enter a valid integer.")
\`\`\`

Output:

\`\`\`text
Please enter a valid integer.
\`\`\`

### Additional exception handling

- else: runs when no exception occurs.
- finally: runs whether an exception occurs or not.
- raise: explicitly raises an exception.

Catch specific exceptions rather than using a broad except clause without a reason.

### Debugging practices

- Read error messages and tracebacks.
- Use print() to inspect intermediate values.
- Use breakpoints in VS Code.
- Test functions with small inputs.
- Check data types and missing values.

## 3.20 Object-Oriented Programming Basics

Object-oriented programming organizes code around classes and objects.

- Class: a blueprint for creating objects.
- Object: an instance of a class.
- Attribute: data stored on an object.
- Method: a function defined in a class.
- Inheritance: creating a class based on another class.
- Encapsulation: organizing and controlling access to data and behavior.
- Polymorphism: allowing different objects to provide different implementations of an interface.

\`\`\`python
class Crop:
    def __init__(self, name, season):
        self.name = name
        self.season = season

    def describe(self):
        return f"{self.name} is grown in {self.season}."

rice = Crop("Rice", "Kharif")
print(rice.describe())
\`\`\`

Output:

\`\`\`text
Rice is grown in Kharif.
\`\`\`

OOP is useful for building reusable and maintainable software systems, including larger ML applications.

## 3.21 Python Best Practices for Machine Learning Engineers

- Use meaningful variable and function names.
- Follow consistent indentation and PEP 8 conventions.
- Break complex programs into reusable functions.
- Use virtual environments for dependencies.
- Validate input data before processing.
- Handle errors and missing files safely.
- Write comments and documentation where useful.
- Use version control such as Git.
- Keep secrets and credentials out of source code.
- Write tests for important functions.
- Avoid unnecessary loops when efficient array operations are available.

## 3.22 Practical Project: Crop Yield Data Analyzer

### Objective

Create a small Python program that stores crop records, calculates average yield, and identifies the highest-yielding crop.

### Complete program

\`\`\`python
crops = [
    {"name": "Rice", "yield_value": 4.5},
    {"name": "Wheat", "yield_value": 3.8},
    {"name": "Maize", "yield_value": 5.1},
    {"name": "Cotton", "yield_value": 2.9}
]

total_yield = sum(crop["yield_value"] for crop in crops)
average_yield = total_yield / len(crops)

highest_crop = max(
    crops,
    key=lambda crop: crop["yield_value"]
)

print("Number of crops:", len(crops))
print("Average yield:", round(average_yield, 2))
print("Highest-yielding crop:", highest_crop["name"])
print("Highest yield:", highest_crop["yield_value"])
\`\`\`

Expected output:

\`\`\`text
Number of crops: 4
Average yield: 4.08
Highest-yielding crop: Maize
Highest yield: 5.1
\`\`\`

### Project extension

1. Add at least five more crop records.
2. Write a function to calculate average yield.
3. Allow the user to search for a crop by name.
4. Save the crop records in a CSV file.
5. Handle invalid input and missing records.

## 3.23 Module 3 Knowledge Check

1. Which Python data type stores key-value pairs?
2. What is the difference between a list and a tuple?
3. Which keyword defines a function?
4. What does the range() function commonly provide in a for loop?
5. What is the purpose of a dictionary's get() method?
6. Which statement exits a loop immediately?
7. What is the difference between == and is?
8. Which Python module provides regular expression functionality?
9. Why is the with statement useful when working with files?
10. What does a try-except block do?

### Answer Key

1. Dictionary (dict).
2. Lists are mutable; tuples are immutable.
3. def.
4. A sequence of numbers, commonly used for iteration.
5. Retrieves a value by key, with an optional default if the key is absent.
6. break.
7. == compares values; is checks object identity.
8. re.
9. It manages resources and automatically closes the file.
10. It handles exceptions so a program can respond to runtime errors.

## 3.24 Module Completion Checklist

By the end of this module, learners should be able to:

- Install Python and configure a development environment.
- Work with variables, data types, and operators.
- Write conditional statements and loops.
- Create functions and understand variable scope.
- Import modules and packages.
- Use lists, tuples, sets, and dictionaries.
- Manipulate strings and use regular expressions.
- Read and write text, CSV, and JSON files.
- Handle exceptions and debug Python programs.
- Understand basic object-oriented programming.
- Build a small data-processing program.
`,
  code: `# Python foundations: analyze crop yield records

crops = [
    {"name": "Rice", "yield_value": 4.5},
    {"name": "Wheat", "yield_value": 3.8},
    {"name": "Maize", "yield_value": 5.1},
    {"name": "Cotton", "yield_value": 2.9}
]

def calculate_average(records):
    if not records:
        return 0
    return sum(item["yield_value"] for item in records) / len(records)

average = calculate_average(crops)
highest = max(crops, key=lambda item: item["yield_value"])

print("Total crops:", len(crops))
print("Average yield:", round(average, 2))
print("Highest-yielding crop:", highest["name"])
print("Yield:", highest["yield_value"])

# Save the records to a CSV file
import csv

with open("crop_yields.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(file, fieldnames=["name", "yield_value"])
    writer.writeheader()
    writer.writerows(crops)

print("CSV file saved successfully.")`,
  language: "python",
  output: `Total crops: 4
Average yield: 4.08
Highest-yielding crop: Maize
Yield: 5.1
CSV file saved successfully.`,
  tip: "Practice each Python concept in Jupyter Notebook or Google Colab. Run the examples, change the values, and observe how the output changes. For machine learning, focus especially on functions, data structures, file handling, exception handling, and writing reusable code."
},
    
{
  title: "4. Python Data Analysis â€“ NumPy, Pandas and Data Visualization",
  content: `
# Module 4: Python Data Analysis â€“ NumPy, Pandas and Data Visualization

## 4.1 Introduction to Data Analysis

Data analysis is the process of collecting, inspecting, cleaning, transforming, and interpreting data to discover useful information and support decision-making.

Machine Learning Engineers use data analysis to understand datasets before training models.

### Main stages of data analysis

1. Define the problem and analysis objective.
2. Collect relevant data.
3. Inspect the dataset structure.
4. Clean missing, duplicate, and incorrect values.
5. Transform and prepare data.
6. Explore patterns and relationships.
7. Visualize important findings.
8. Communicate conclusions.

### Common Python libraries

- NumPy: numerical computing and arrays.
- Pandas: tabular data manipulation.
- Matplotlib: general-purpose plotting.
- Seaborn: statistical visualization.
- SciPy: scientific and statistical computing.

## 4.2 Introduction to NumPy

NumPy stands for Numerical Python. It provides efficient multidimensional arrays and mathematical operations.

### Installing NumPy

\`\`\`bash
python -m pip install numpy
\`\`\`

### Importing NumPy

\`\`\`python
import numpy as np

numbers = np.array([10, 20, 30, 40, 50])

print(numbers)
print(type(numbers))
\`\`\`

Output:

\`\`\`text
[10 20 30 40 50]
<class 'numpy.ndarray'>
\`\`\`

### Why NumPy is important

- Efficient numerical operations.
- Multidimensional array support.
- Vectorized calculations.
- Broadcasting.
- Mathematical and statistical functions.
- Foundation for many machine learning libraries.

## 4.3 Creating NumPy Arrays

NumPy supports arrays of different dimensions.

### One-dimensional array

\`\`\`python
import numpy as np

arr = np.array([1, 2, 3, 4])
print(arr)
print(arr.ndim)
\`\`\`

Output:

\`\`\`text
[1 2 3 4]
1
\`\`\`

### Two-dimensional array

\`\`\`python
matrix = np.array([
    [1, 2, 3],
    [4, 5, 6]
])

print(matrix)
print(matrix.ndim)
print(matrix.shape)
\`\`\`

Output:

\`\`\`text
[[1 2 3]
 [4 5 6]]
2
(2, 3)
\`\`\`

### Useful array creation functions

- np.zeros(): creates arrays filled with zeros.
- np.ones(): creates arrays filled with ones.
- np.full(): fills an array with a specified value.
- np.arange(): creates evenly spaced values using a step.
- np.linspace(): creates a specified number of evenly spaced values.
- np.eye(): creates an identity matrix.
- np.random.default_rng(): creates a random number generator.

\`\`\`python
import numpy as np

print(np.zeros(3))
print(np.ones(3))
print(np.arange(1, 6))
print(np.linspace(0, 1, 5))
\`\`\`

Output:

\`\`\`text
[0. 0. 0.]
[1. 1. 1.]
[1 2 3 4 5]
[0.   0.25 0.5  0.75 1.  ]
\`\`\`

## 4.4 NumPy Array Attributes and Data Types

Important array attributes:

- ndim: number of dimensions.
- shape: size along each dimension.
- size: total number of elements.
- dtype: element data type.
- itemsize: bytes used by each element.

\`\`\`python
import numpy as np

arr = np.array([[1, 2, 3], [4, 5, 6]])

print("Dimensions:", arr.ndim)
print("Shape:", arr.shape)
print("Total elements:", arr.size)
print("Data type:", arr.dtype)
\`\`\`

Output:

\`\`\`text
Dimensions: 2
Shape: (2, 3)
Total elements: 6
Data type: int64
\`\`\`

The exact integer dtype can vary by platform.

### Changing data types

\`\`\`python
arr = np.array([1, 2, 3])
float_arr = arr.astype(float)

print(float_arr)
print(float_arr.dtype)
\`\`\`

Output:

\`\`\`text
[1. 2. 3.]
float64
\`\`\`

## 4.5 NumPy Indexing and Slicing

Indexing accesses individual elements. Slicing selects a range of elements.

### One-dimensional indexing

\`\`\`python
values = np.array([10, 20, 30, 40, 50])

print(values[0])
print(values[-1])
print(values[1:4])
\`\`\`

Output:

\`\`\`text
10
50
[20 30 40]
\`\`\`

### Two-dimensional indexing

\`\`\`python
matrix = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

print(matrix[0, 1])
print(matrix[1, :])
print(matrix[:, 1])
\`\`\`

Output:

\`\`\`text
20
[40 50 60]
[20 50]
\`\`\`

### Boolean indexing

\`\`\`python
values = np.array([12, 25, 8, 40, 18])

print(values[values > 20])
\`\`\`

Output:

\`\`\`text
[25 40]
\`\`\`

Boolean indexing is useful for selecting records that meet specific conditions.

## 4.6 Array Reshaping and Manipulation

Reshaping changes an array's dimensions without changing its total number of elements.

\`\`\`python
import numpy as np

arr = np.arange(1, 7)
matrix = arr.reshape(2, 3)

print(matrix)
print(matrix.flatten())
\`\`\`

Output:

\`\`\`text
[[1 2 3]
 [4 5 6]]
[1 2 3 4 5 6]
\`\`\`

### Common operations

- reshape(): changes array shape.
- flatten(): returns a flattened copy.
- ravel(): returns a flattened array, often as a view where possible.
- transpose(): swaps dimensions.
- concatenate(): joins arrays along an axis.
- stack(): combines arrays along a new axis.
- split(): divides arrays into sections.

\`\`\`python
a = np.array([1, 2])
b = np.array([3, 4])

print(np.concatenate((a, b)))
\`\`\`

Output:

\`\`\`text
[1 2 3 4]
\`\`\`

## 4.7 NumPy Mathematical and Statistical Operations

NumPy provides fast mathematical and statistical functions.

\`\`\`python
import numpy as np

yield_values = np.array([3.5, 4.0, 4.5, 5.0, 5.5])

print("Sum:", np.sum(yield_values))
print("Mean:", np.mean(yield_values))
print("Median:", np.median(yield_values))
print("Minimum:", np.min(yield_values))
print("Maximum:", np.max(yield_values))
print("Standard deviation:", np.std(yield_values))
\`\`\`

Output:

\`\`\`text
Sum: 22.5
Mean: 4.5
Median: 4.5
Minimum: 3.5
Maximum: 5.5
Standard deviation: 0.7071067811865476
\`\`\`

By default, np.std() calculates population standard deviation using ddof=0.

Other useful functions:

- np.var(): variance.
- np.percentile(): percentiles.
- np.argmax(): index of maximum value.
- np.argmin(): index of minimum value.
- np.unique(): unique values.
- np.cumsum(): cumulative sum.
- np.corrcoef(): correlation coefficients.

## 4.8 Vectorization and Broadcasting

### Vectorization

Vectorization performs operations on entire arrays without explicitly writing Python loops.

\`\`\`python
import numpy as np

prices = np.array([100, 200, 300])
discounted_prices = prices * 0.90

print(discounted_prices)
\`\`\`

Output:

\`\`\`text
[ 90. 180. 270.]
\`\`\`

Vectorized operations often improve performance and make numerical code easier to read.

### Broadcasting

Broadcasting allows NumPy to perform operations on arrays with compatible shapes.

\`\`\`python
matrix = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

adjusted = matrix + 5

print(adjusted)
\`\`\`

Output:

\`\`\`text
[[15 25 35]
 [45 55 65]]
\`\`\`

Broadcasting follows dimension compatibility rules. Dimensions must match or one of them must be 1.

## 4.9 NumPy Random Number Generation

Random numbers are useful in simulations, sampling, and experiments.

\`\`\`python
import numpy as np

rng = np.random.default_rng(42)

print(rng.integers(1, 10, size=5))
print(rng.random(3))
\`\`\`

Output:

\`\`\`text
[1 7 6 4 4]
[0.69736803 0.09417735 0.97562235]
\`\`\`

A fixed seed makes results reproducible for the same generator and environment.

Common methods include:

- integers(): random integers.
- random(): uniform random values between 0 and 1.
- normal(): normally distributed values.
- choice(): random selection.
- permutation(): random permutation.

## 4.10 Introduction to Pandas

Pandas is a Python library for data manipulation and analysis.

Its two main data structures are:

- Series: one-dimensional labeled data.
- DataFrame: two-dimensional tabular data.

### Installing Pandas

\`\`\`bash
python -m pip install pandas
\`\`\`

### Importing Pandas

\`\`\`python
import pandas as pd

print(pd.__version__)
\`\`\`

## 4.11 Pandas Series

A Series is a one-dimensional labeled data structure.

\`\`\`python
import pandas as pd

yield_values = pd.Series(
    [4.5, 3.8, 5.1],
    index=["Rice", "Wheat", "Maize"]
)

print(yield_values)
print(yield_values["Rice"])
\`\`\`

Output:

\`\`\`text
Rice     4.5
Wheat    3.8
Maize    5.1
dtype: float64
4.5
\`\`\`

A Series can contain a variety of data types, although consistent types are often preferable for numerical analysis.

## 4.12 Pandas DataFrames

A DataFrame is a two-dimensional table with rows and columns.

\`\`\`python
import pandas as pd

data = {
    "Crop": ["Rice", "Wheat", "Maize"],
    "Region": ["North", "South", "East"],
    "Yield": [4.5, 3.8, 5.1]
}

df = pd.DataFrame(data)

print(df)
\`\`\`

Output:

\`\`\`text
    Crop Region  Yield
0   Rice  North    4.5
1  Wheat  South    3.8
2  Maize   East    5.1
\`\`\`

### Important DataFrame properties

- df.shape: rows and columns.
- df.columns: column names.
- df.index: row labels.
- df.dtypes: column data types.
- df.size: number of values.
- df.values: underlying values.
- df.empty: checks whether the DataFrame is empty.

## 4.13 Importing CSV and Excel Files

Real-world machine learning projects commonly use CSV and Excel datasets.

### Reading CSV files

\`\`\`python
import pandas as pd

df = pd.read_csv("crop_yield.csv")

print(df.head())
\`\`\`

### Reading Excel files

\`\`\`python
import pandas as pd

df = pd.read_excel("crop_yield.xlsx", sheet_name=0)

print(df.head())
\`\`\`

Excel support may require:

\`\`\`bash
python -m pip install openpyxl
\`\`\`

### Saving datasets

\`\`\`python
df.to_csv("cleaned_crop_yield.csv", index=False)
df.to_excel("cleaned_crop_yield.xlsx", index=False)
\`\`\`

Useful parameters include:

- sep: delimiter.
- header: header row.
- names: custom column names.
- usecols: selected columns.
- dtype: data types.
- parse_dates: date columns.
- na_values: additional missing-value markers.

Always inspect imported data to confirm that columns, data types, and missing values were interpreted correctly.

## 4.14 Inspecting and Understanding a Dataset

Before cleaning or training a model, inspect the dataset.

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "Crop": ["Rice", "Wheat", "Maize", "Cotton"],
    "Yield": [4.5, 3.8, 5.1, 2.9],
    "Rainfall": [1200, 650, 800, 500]
})

print(df.head())
print(df.tail())
print(df.shape)
print(df.info())
print(df.describe())
\`\`\`

Important inspection methods:

- head(): first rows.
- tail(): last rows.
- sample(): random sample.
- info(): columns, data types, and non-null counts.
- describe(): summary statistics.
- value_counts(): frequency counts.
- nunique(): number of unique values.
- isna().sum(): missing values by column.

## 4.15 Selecting, Filtering and Sorting Data

### Selecting columns

\`\`\`python
print(df["Crop"])
print(df[["Crop", "Yield"]])
\`\`\`

### Selecting rows with loc and iloc

- loc selects using labels.
- iloc selects using integer positions.

\`\`\`python
print(df.loc[0, "Crop"])
print(df.iloc[0:2, 0:2])
\`\`\`

### Filtering records

\`\`\`python
high_yield = df[df["Yield"] > 4.0]

print(high_yield)
\`\`\`

### Multiple conditions

\`\`\`python
result = df[
    (df["Yield"] > 3.0) &
    (df["Rainfall"] < 1000)
]

print(result)
\`\`\`

Use &, |, and ~ for element-wise Pandas conditions, with each comparison enclosed in parentheses.

### Sorting data

\`\`\`python
sorted_df = df.sort_values(
    by="Yield",
    ascending=False
)

print(sorted_df)
\`\`\`

Output:

\`\`\`text
     Crop  Yield  Rainfall
2   Maize    5.1       800
0    Rice    4.5      1200
1   Wheat    3.8       650
3  Cotton    2.9       500
\`\`\`

## 4.16 Handling Missing Values

Missing values occur when information is unavailable or not recorded.

### Detecting missing values

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "Crop": ["Rice", "Wheat", "Maize", "Cotton"],
    "Yield": [4.5, None, 5.1, 2.9],
    "Rainfall": [1200, 650, None, 500]
})

print(df.isna().sum())
\`\`\`

Output:

\`\`\`text
Crop        0
Yield       1
Rainfall    1
dtype: int64
\`\`\`

### Removing missing values

\`\`\`python
clean_df = df.dropna()
\`\`\`

### Filling missing values

\`\`\`python
df["Yield"] = df["Yield"].fillna(df["Yield"].median())
df["Rainfall"] = df["Rainfall"].fillna(df["Rainfall"].median())

print(df)
\`\`\`

Output:

\`\`\`text
     Crop  Yield  Rainfall
0    Rice    4.5    1200.0
1   Wheat    4.5     650.0
2   Maize    5.1     650.0
3  Cotton    2.9     500.0
\`\`\`

### Choosing a missing-value strategy

- Mean: useful for suitable numerical distributions without strong outlier influence.
- Median: often more robust to outliers.
- Mode: useful for categorical values.
- Forward/backward fill: useful for certain ordered or time-series data.
- Drop rows or columns: when justified by the analysis.

In machine learning, fit imputation rules on training data only, then apply those rules to validation and test data to avoid data leakage.

## 4.17 Removing Duplicates and Correcting Data

Duplicate records can distort statistics and model training.

\`\`\`python
df = pd.DataFrame({
    "Crop": ["Rice", "Wheat", "Rice"],
    "Yield": [4.5, 3.8, 4.5]
})

print("Duplicates:", df.duplicated().sum())

clean_df = df.drop_duplicates()

print(clean_df)
\`\`\`

Output:

\`\`\`text
Duplicates: 1
    Crop  Yield
0   Rice    4.5
1  Wheat    3.8
\`\`\`

### Renaming columns

\`\`\`python
df = df.rename(columns={"Yield": "Yield_Tonnes"})
\`\`\`

### Correcting data types

\`\`\`python
df["Yield"] = pd.to_numeric(df["Yield"], errors="coerce")
\`\`\`

The coerce option converts invalid numeric values into missing values. Inspect those values before deciding how to handle them.

## 4.18 Data Transformation and Feature Creation

Data transformation prepares information for analysis and machine learning.

Common transformations:

- Scaling numerical values.
- Encoding categorical variables.
- Converting data types.
- Extracting date components.
- Creating derived features.
- Standardizing column names.

### Creating a new feature

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "Area": [2, 3, 4],
    "Yield_Per_Hectare": [4.5, 3.8, 5.1]
})

df["Total_Production"] = (
    df["Area"] * df["Yield_Per_Hectare"]
)

print(df)
\`\`\`

Output:

\`\`\`text
   Area  Yield_Per_Hectare  Total_Production
0     2                4.5               9.0
1     3                3.8              11.4
2     4                5.1              20.4
\`\`\`

For predictive modeling, avoid creating features that use information unavailable at prediction time.

## 4.19 GroupBy and Aggregation

GroupBy splits records into groups, applies calculations, and combines results.

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "Region": ["North", "South", "North", "South"],
    "Crop": ["Rice", "Wheat", "Maize", "Rice"],
    "Yield": [4.5, 3.8, 5.1, 4.2]
})

result = df.groupby("Region")["Yield"].mean()

print(result)
\`\`\`

Output:

\`\`\`text
Region
North    4.8
South    4.0
Name: Yield, dtype: float64
\`\`\`

### Multiple aggregation functions

\`\`\`python
summary = df.groupby("Region").agg(
    average_yield=("Yield", "mean"),
    maximum_yield=("Yield", "max"),
    crop_count=("Crop", "count")
)

print(summary)
\`\`\`

Output:

\`\`\`text
        average_yield  maximum_yield  crop_count
Region
North             4.8            5.1           2
South             4.0            4.2           2
\`\`\`

Other useful aggregation functions include sum(), count(), min(), max(), median(), and std().

## 4.20 Merging, Joining and Concatenating DataFrames

Combining datasets is a common data preparation task.

### Merge

Merge combines datasets using matching columns or indexes.

\`\`\`python
import pandas as pd

crops = pd.DataFrame({
    "Crop_ID": [1, 2],
    "Crop": ["Rice", "Wheat"]
})

yields = pd.DataFrame({
    "Crop_ID": [1, 2],
    "Yield": [4.5, 3.8]
})

result = pd.merge(crops, yields, on="Crop_ID")

print(result)
\`\`\`

Output:

\`\`\`text
   Crop_ID   Crop  Yield
0        1   Rice    4.5
1        2  Wheat    3.8
\`\`\`

### Merge types

- inner: matching keys only.
- left: all left records and matching right records.
- right: all right records and matching left records.
- outer: all keys from both datasets.

### Concatenation

\`\`\`python
first = pd.DataFrame({"Crop": ["Rice", "Wheat"]})
second = pd.DataFrame({"Crop": ["Maize", "Cotton"]})

combined = pd.concat(
    [first, second],
    ignore_index=True
)

print(combined)
\`\`\`

Output:

\`\`\`text
     Crop
0    Rice
1   Wheat
2   Maize
3  Cotton
\`\`\`

Use join() for combining DataFrames based on indexes or specified keys.

## 4.21 Pivot Tables and Cross-Tabulation

Pivot tables summarize data across multiple categories.

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "Region": ["North", "North", "South", "South"],
    "Crop": ["Rice", "Wheat", "Rice", "Wheat"],
    "Yield": [4.5, 3.8, 4.2, 4.0]
})

pivot = pd.pivot_table(
    df,
    values="Yield",
    index="Region",
    columns="Crop",
    aggfunc="mean"
)

print(pivot)
\`\`\`

Output:

\`\`\`text
Crop    Rice  Wheat
Region
North    4.5    3.8
South    4.2    4.0
\`\`\`

pd.crosstab() creates frequency tables for categorical variables.

Pivot tables are useful for comparing model performance, crop yields, customer groups, and business metrics.

## 4.22 Introduction to Matplotlib

Matplotlib is a Python library for creating charts and visualizations.

### Installing Matplotlib

\`\`\`bash
python -m pip install matplotlib
\`\`\`

### Line chart

\`\`\`python
import matplotlib.pyplot as plt

years = [2020, 2021, 2022, 2023, 2024]
yield_values = [3.5, 3.7, 4.0, 4.3, 4.6]

plt.plot(years, yield_values, marker="o")
plt.title("Crop Yield Trend")
plt.xlabel("Year")
plt.ylabel("Yield")
plt.grid(True)
plt.show()
\`\`\`

Line charts are useful for time-series trends.

### Bar chart

\`\`\`python
crops = ["Rice", "Wheat", "Maize"]
yields = [4.5, 3.8, 5.1]

plt.bar(crops, yields)
plt.title("Average Crop Yield")
plt.xlabel("Crop")
plt.ylabel("Yield")
plt.show()
\`\`\`

Bar charts compare categories.

### Histogram

\`\`\`python
values = [2.1, 2.5, 3.0, 3.2, 3.5, 3.8, 4.0, 4.2]

plt.hist(values, bins=5)
plt.title("Yield Distribution")
plt.xlabel("Yield")
plt.ylabel("Frequency")
plt.show()
\`\`\`

Histograms show numerical distributions.

### Scatter plot

\`\`\`python
rainfall = [400, 500, 600, 700, 800]
yield_values = [2.8, 3.2, 3.5, 4.0, 4.4]

plt.scatter(rainfall, yield_values)
plt.title("Rainfall vs Crop Yield")
plt.xlabel("Rainfall")
plt.ylabel("Yield")
plt.show()
\`\`\`

Scatter plots help explore relationships between numerical variables.

### Other Matplotlib charts

- Pie charts.
- Box plots.
- Area charts.
- Error bars.
- Subplots for multiple charts.

Always include readable titles, labels, units, and legends where appropriate.

## 4.23 Introduction to Seaborn

Seaborn is a statistical visualization library built on Matplotlib.

### Installing Seaborn

\`\`\`bash
python -m pip install seaborn
\`\`\`

### Importing Seaborn

\`\`\`python
import seaborn as sns
import matplotlib.pyplot as plt
\`\`\`

### Count plot

\`\`\`python
import seaborn as sns
import matplotlib.pyplot as plt

df = sns.load_dataset("tips")

sns.countplot(data=df, x="day")
plt.title("Number of Records by Day")
plt.show()
\`\`\`

### Box plot

\`\`\`python
sns.boxplot(data=df, x="day", y="total_bill")
plt.title("Bill Distribution by Day")
plt.show()
\`\`\`

Box plots show median, quartiles, and potential outliers.

### Scatter plot with regression line

\`\`\`python
sns.regplot(
    data=df,
    x="total_bill",
    y="tip"
)

plt.title("Total Bill vs Tip")
plt.show()
\`\`\`

### Heatmap

\`\`\`python
numeric_df = df.select_dtypes(include="number")
correlation = numeric_df.corr()

sns.heatmap(
    correlation,
    annot=True,
    cmap="coolwarm"
)

plt.title("Correlation Heatmap")
plt.show()
\`\`\`

### Pair plot

\`\`\`python
sns.pairplot(df.select_dtypes(include="number"))
plt.show()
\`\`\`

Pair plots compare relationships across multiple numerical features.

Note: sns.load_dataset() may require an internet connection to download its example dataset. For offline work, use a local DataFrame.

## 4.24 Exploratory Data Analysis (EDA)

Exploratory Data Analysis is the process of examining data to understand its structure, distributions, patterns, relationships, and possible quality problems.

### EDA workflow

1. Understand the problem and dataset.
2. Inspect rows, columns, and data types.
3. Identify missing and duplicate values.
4. Calculate descriptive statistics.
5. Analyze numerical distributions.
6. Explore categorical frequencies.
7. Examine relationships between variables.
8. Investigate outliers.
9. Summarize findings and limitations.

### Descriptive analysis

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "Crop": ["Rice", "Wheat", "Maize", "Cotton", "Rice"],
    "Rainfall": [1200, 650, 800, 500, 1100],
    "Yield": [4.5, 3.8, 5.1, 2.9, 4.2]
})

print(df.describe())
print(df["Crop"].value_counts())
print(df.corr(numeric_only=True))
\`\`\`

### Understanding correlations

Correlation describes the strength and direction of an association between numerical variables.

- Positive correlation: variables tend to increase together.
- Negative correlation: one variable tends to decrease as the other increases.
- Near-zero correlation: little linear association is detected.

Correlation does not establish causation. A high correlation alone does not prove that one variable causes another.

### Detecting outliers

Use histograms, box plots, domain knowledge, and statistical methods such as the interquartile range (IQR).

\`\`\`python
Q1 = df["Yield"].quantile(0.25)
Q3 = df["Yield"].quantile(0.75)

IQR = Q3 - Q1

lower_bound = Q1 - 1.5 * IQR
upper_bound = Q3 + 1.5 * IQR

outliers = df[
    (df["Yield"] < lower_bound) |
    (df["Yield"] > upper_bound)
]

print(outliers)
\`\`\`

An outlier is not automatically an error. Investigate it before removing or changing it.

## 4.25 Data Leakage and Reproducible Analysis

Data leakage happens when information that would not be available at prediction time influences model training or evaluation.

Examples:

- Using future information to predict the past.
- Calculating preprocessing statistics using the entire dataset before splitting.
- Including a target-derived feature.
- Duplicating related records across training and test sets.

### Good practices

- Split data before fitting preprocessing steps.
- Fit scalers and imputers using training data only.
- Apply the fitted transformations to validation and test data.
- Use time-aware splits for appropriate time-series problems.
- Set random seeds where reproducibility is important.
- Document data sources and transformations.

Scikit-learn pipelines help combine preprocessing and model training while reducing leakage risks.

## 4.26 Practical Project: Crop Yield Exploratory Data Analysis

### Objective

Analyze a sample agricultural dataset using NumPy, Pandas, Matplotlib, and Seaborn.

### Complete project code

\`\`\`python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Create a sample dataset
data = {
    "Crop": [
        "Rice", "Wheat", "Maize", "Cotton",
        "Rice", "Wheat", "Maize", "Cotton"
    ],
    "Region": [
        "North", "North", "South", "South",
        "East", "East", "West", "West"
    ],
    "Rainfall": [
        1200, 650, 800, 500,
        1100, 700, 850, 550
    ],
    "Temperature": [
        28, 22, 26, 30,
        27, 23, 25, 29
    ],
    "Yield": [
        4.5, 3.8, 5.1, 2.9,
        4.2, 4.0, 4.8, 3.1
    ]
}

df = pd.DataFrame(data)

# Inspect the dataset
print("Dataset shape:", df.shape)
print("\\nDataset information:")
print(df.info())

print("\\nSummary statistics:")
print(df.describe())

# Calculate average yield by crop
crop_summary = df.groupby("Crop")["Yield"].mean()

print("\\nAverage yield by crop:")
print(crop_summary.round(2))

# Calculate correlation
correlation = df[
    ["Rainfall", "Temperature", "Yield"]
].corr()

print("\\nCorrelation matrix:")
print(correlation.round(2))

# Visualize average crop yield
plt.figure(figsize=(8, 5))

sns.barplot(
    x=crop_summary.index,
    y=crop_summary.values
)

plt.title("Average Yield by Crop")
plt.xlabel("Crop")
plt.ylabel("Average Yield")
plt.tight_layout()
plt.show()

# Visualize rainfall and yield
plt.figure(figsize=(8, 5))

sns.scatterplot(
    data=df,
    x="Rainfall",
    y="Yield",
    hue="Crop"
)

plt.title("Rainfall vs Crop Yield")
plt.tight_layout()
plt.show()

print("\\nEDA completed successfully.")
\`\`\`

Expected numerical results:

\`\`\`text
Dataset shape: (8, 5)

Average yield by crop:
Crop
Cotton    3.00
Maize     4.95
Rice      4.35
Wheat     3.90

EDA completed successfully.
\`\`\`

The project also displays two charts: average yield by crop and rainfall versus yield.

### Project extensions

1. Import a real crop-yield CSV dataset.
2. Identify missing values and duplicates.
3. Compare yield across regions and seasons.
4. Investigate outliers.
5. Create a correlation heatmap.
6. Save the cleaned dataset.
7. Write a short report describing the findings.

## 4.27 Module 4 Knowledge Check

1. What does NumPy stand for?
2. What is the main difference between a NumPy array and a Python list?
3. Which attribute returns the dimensions of a NumPy array?
4. What is broadcasting in NumPy?
5. What is the difference between a Pandas Series and a DataFrame?
6. Which method displays the first five rows of a DataFrame by default?
7. How can missing values be detected in Pandas?
8. What is the purpose of groupby()?
9. What is the difference between merge() and concat()?
10. Which Matplotlib function creates a histogram?
11. What is the purpose of a Seaborn heatmap?
12. What does EDA stand for?
13. Why should preprocessing be fitted using training data only?
14. Does correlation prove causation?
15. What is the IQR used for in exploratory data analysis?

### Answer Key

1. Numerical Python.
2. NumPy arrays support efficient vectorized numerical operations and multidimensional data.
3. shape.
4. Applying operations to arrays with compatible dimensions.
5. Series is one-dimensional; DataFrame is two-dimensional.
6. head().
7. isna() or isnull().
8. It groups records so calculations can be performed for each group.
9. merge() combines using keys or indexes; concat() joins along an axis.
10. plt.hist().
11. It visualizes a matrix of values, often a correlation matrix.
12. Exploratory Data Analysis.
13. To prevent information leakage from validation or test data.
14. No.
15. It helps identify potential outliers using the spread of the middle 50% of observations.

## 4.28 Module Completion Checklist

By the end of this module, learners should be able to:

- Create and manipulate NumPy arrays.
- Understand array dimensions, shapes, and data types.
- Apply indexing, slicing, reshaping, and broadcasting.
- Perform vectorized numerical and statistical operations.
- Create and manipulate Pandas Series and DataFrames.
- Import and export CSV and Excel datasets.
- Inspect, select, filter, and sort data.
- Handle missing values and duplicate records.
- Transform data and create new features.
- Group and aggregate records.
- Merge, join, and concatenate datasets.
- Build pivot tables and cross-tabulations.
- Create charts using Matplotlib and Seaborn.
- Perform exploratory data analysis.
- Recognize outliers, correlations, and data leakage.
- Prepare a dataset for subsequent machine learning workflows.
`,
  code: `# Crop Yield Exploratory Data Analysis
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

data = {
    "Crop": ["Rice", "Wheat", "Maize", "Cotton",
             "Rice", "Wheat", "Maize", "Cotton"],
    "Region": ["North", "North", "South", "South",
               "East", "East", "West", "West"],
    "Rainfall": [1200, 650, 800, 500, 1100, 700, 850, 550],
    "Temperature": [28, 22, 26, 30, 27, 23, 25, 29],
    "Yield": [4.5, 3.8, 5.1, 2.9, 4.2, 4.0, 4.8, 3.1]
}

df = pd.DataFrame(data)

print("Dataset shape:", df.shape)
print("\\nAverage yield by crop:")
print(df.groupby("Crop")["Yield"].mean().round(2))

print("\\nCorrelation matrix:")
print(df[["Rainfall", "Temperature", "Yield"]].corr().round(2))

sns.barplot(
    x="Crop",
    y="Yield",
    data=df
)
plt.title("Crop Yield Comparison")
plt.tight_layout()
plt.show()

sns.scatterplot(
    data=df,
    x="Rainfall",
    y="Yield",
    hue="Crop"
)
plt.title("Rainfall vs Crop Yield")
plt.tight_layout()
plt.show()

print("EDA completed successfully.")`,
  language: "python",
  output: `Dataset shape: (8, 5)

Average yield by crop:
Crop
Cotton    3.00
Maize     4.95
Rice      4.35
Wheat     3.90

EDA completed successfully.

Two visualizations are displayed:
1. Crop Yield Comparison bar chart.
2. Rainfall vs Crop Yield scatter plot.`,
  tip: "Practice with real CSV datasets. Learn NumPy array operations and Pandas data manipulation thoroughly before moving into machine learning. Always investigate missing values, duplicates, outliers, and possible data leakage before training a model."
},

{
  title: "Module 5: Statistics and Probability for Machine Learning",
  content: `
# Module 5: Statistics and Probability for Machine Learning

## Learning objectives
By the end of this module, you should be able to:
- Summarize datasets using descriptive statistics.
- Understand probability and common probability distributions.
- Explain sampling, the Central Limit Theorem, and confidence intervals.
- Perform hypothesis tests and interpret p-values.
- Measure relationships between variables.
- Understand simple linear regression and A/B testing.
- Use Python and SciPy for statistical analysis.

## 5.1 Why statistics matters in machine learning

Statistics helps ML engineers understand data, identify patterns, quantify uncertainty, compare models, and make evidence-based decisions.

Examples:
- Estimate average customer spending.
- Measure variation in crop yields.
- Determine whether a new recommendation system improves engagement.
- Identify unusual network activity.
- Decide whether a model's performance difference is meaningful.

Descriptive statistics summarize observed data. Inferential statistics use samples to draw conclusions about a larger population.

## 5.2 Population, sample, and sampling

- Population: the complete group being studied.
- Sample: a smaller group selected from the population.
- Parameter: a numerical property of a population.
- Statistic: a numerical value calculated from a sample.
- Sampling: selecting observations for analysis.

Common sampling methods:
1. Simple random sampling: every observation has an equal chance of selection.
2. Systematic sampling: select observations at regular intervals.
3. Stratified sampling: divide the population into groups and sample from each group.
4. Cluster sampling: select entire groups or clusters.

A sample should represent the population. Biased or unrepresentative samples can lead to misleading conclusions.

## 5.3 Measures of central tendency

Central tendency describes the center of a dataset.

- Mean: sum of values divided by the number of values.
- Median: middle value after sorting.
- Mode: most frequently occurring value.

Example data: 10, 20, 20, 30, 70.

Mean = 30, median = 20, mode = 20.

The mean is affected by extreme values. The median is often more useful for highly skewed data, such as income or house prices.

## 5.4 Measures of dispersion

Dispersion describes how spread out values are.

- Range = maximum âˆ’ minimum.
- Variance: average squared deviation from the mean.
- Standard deviation: square root of variance.
- Interquartile range (IQR) = Q3 âˆ’ Q1.

A small standard deviation indicates values are relatively close to the mean. A large standard deviation indicates greater spread.

For population data, variance divides by N. For sample variance, the usual unbiased estimator divides by n âˆ’ 1.

## 5.5 Percentiles and quartiles

A percentile indicates the value below which a specified percentage of observations falls.

- 25th percentile: first quartile (Q1).
- 50th percentile: median (Q2).
- 75th percentile: third quartile (Q3).
- IQR: Q3 âˆ’ Q1.

Percentiles help compare observations and identify potential outliers.

A common IQR rule flags values below Q1 âˆ’ 1.5 Ã— IQR or above Q3 + 1.5 Ã— IQR. These are potential outliers, not automatically errors.

## 5.6 Probability fundamentals

Probability measures how likely an event is to occur.

For equally likely outcomes:

P(A) = Number of favorable outcomes / Total possible outcomes.

Important concepts:
- Experiment: a process that produces an outcome.
- Sample space: all possible outcomes.
- Event: one or more outcomes of interest.
- Complement: the event that A does not occur.
- Independent events: the occurrence of one does not change the probability of the other.
- Conditional probability: probability of A given that B has occurred.

Rules:
- 0 â‰¤ P(A) â‰¤ 1
- P(not A) = 1 âˆ’ P(A)
- P(A or B) = P(A) + P(B) âˆ’ P(A and B)

For independent events:
P(A and B) = P(A) Ã— P(B).

## 5.7 Conditional probability and Bayes' theorem

Conditional probability is:

P(A | B) = P(A and B) / P(B), when P(B) is greater than zero.

Bayes' theorem:

P(A | B) = P(B | A) Ã— P(A) / P(B).

It updates the probability of a hypothesis after observing evidence.

ML applications include:
- Spam detection.
- Medical screening analysis.
- Fraud detection.
- Bayesian classification.
- Risk estimation.

A classifier's output should be interpreted carefully: a high predicted probability is not automatically proof that an event will occur.

## 5.8 Random variables and expected value

A random variable assigns a numerical value to each possible outcome.

- Discrete random variable: countable outcomes, such as the number of customer complaints.
- Continuous random variable: values across a range, such as temperature or time.

Expected value is the probability-weighted average of possible outcomes.

For a discrete variable:

E(X) = Î£ x Ã— P(X = x).

Expected value describes a long-run average; an individual observation can be different.

## 5.9 Probability distributions

A probability distribution describes how probabilities are assigned to possible values.

Important distributions:

1. Uniform distribution: outcomes have equal probability over a specified range.
2. Normal distribution: symmetric, bell-shaped distribution described by mean and standard deviation.
3. Binomial distribution: number of successes in a fixed number of independent trials with the same success probability.
4. Bernoulli distribution: one trial with two possible outcomes.
5. Poisson distribution: models counts of events in a fixed interval under suitable assumptions.

Examples:
- Normal: measurement errors or some biological measurements.
- Binomial: number of successful calls in a fixed number of attempts.
- Poisson: number of incoming requests during a time interval.

Not every real-world dataset follows a normal distribution. Check the data before choosing a statistical method.

## 5.10 Normal distribution and standard scores

A normal distribution is symmetric around its mean.

The standard score, or z-score, measures how many standard deviations a value is from the mean:

z = (x âˆ’ mean) / standard deviation.

A positive z-score is above the mean; a negative z-score is below it.

The empirical rule is an approximate description of a normal distribution:
- About 68% of values lie within one standard deviation of the mean.
- About 95% lie within two standard deviations.
- About 99.7% lie within three standard deviations.

These percentages apply approximately when the distribution is normal.

## 5.11 Sampling distributions and the Central Limit Theorem

A sampling distribution describes the behavior of a statistic across repeated samples.

The Central Limit Theorem states that, under appropriate conditions, the sampling distribution of the sample mean becomes approximately normal as sample size increases, even when the original population is not normal.

The standard error of the sample mean is:

SE = sample standard deviation / âˆšsample size.

The standard error measures the variability of sample means, not the spread of individual observations.

## 5.12 Confidence intervals

A confidence interval provides a range of plausible values for a population parameter using sample data.

A common approximate interval for a mean with a sufficiently large sample is:

Sample mean Â± critical value Ã— standard error.

A 95% confidence procedure produces intervals that contain the true parameter in approximately 95% of repeated samples when the assumptions hold.

A 95% confidence interval does not mean there is a 95% probability that the fixed population parameter lies inside this particular calculated interval.

Confidence intervals are useful when comparing estimates and communicating uncertainty.

## 5.13 Hypothesis testing

Hypothesis testing evaluates evidence about a claim.

- Null hypothesis (H0): the default claim, often no difference or no effect.
- Alternative hypothesis (H1): the competing claim.
- Significance level (alpha): the chosen threshold, often 0.05.
- Test statistic: a value calculated from sample data.
- p-value: the probability, assuming the null hypothesis and test assumptions are true, of observing a result at least as extreme as the one obtained.

Decision:
- If p-value â‰¤ alpha, reject H0.
- If p-value > alpha, fail to reject H0.

A p-value is not the probability that the null hypothesis is true. Statistical significance does not necessarily imply practical importance.

## 5.14 Type I and Type II errors

- Type I error: rejecting a true null hypothesis (false positive).
- Type II error: failing to reject a false null hypothesis (false negative).
- Statistical power: probability of correctly rejecting a false null hypothesis.

Power is affected by sample size, effect size, variability, and significance level.

Increasing sample size can improve the ability to detect a real effect, but study design and data quality remain important.

## 5.15 Common statistical tests

Choose a test based on the research question, data type, sampling design, and assumptions.

- One-sample t-test: compares a sample mean with a reference value.
- Independent two-sample t-test: compares means of two independent groups.
- Paired t-test: compares paired measurements, such as before-and-after observations.
- Chi-square test: examines relationships between categorical variables or compares observed counts with expected counts.
- ANOVA: compares means across three or more groups.
- Non-parametric tests: alternatives when the assumptions of certain parametric tests are not appropriate.

Always inspect assumptions and report effect sizes and confidence intervals when relevant.

## 5.16 Correlation and covariance

Covariance indicates whether two variables tend to move together.

Correlation standardizes the relationship and usually ranges from âˆ’1 to +1.

- +1: perfect positive linear association.
- 0: no linear association.
- âˆ’1: perfect negative linear association.

Pearson correlation measures linear association. Spearman correlation measures monotonic association using ranks and can be useful when relationships are not linear or data are ordinal.

Important: correlation does not prove causation. A third variable or coincidence may explain an observed relationship.

## 5.17 Simple linear regression

Linear regression models a relationship between a numerical target and one or more input variables.

Simple linear regression:

y = intercept + slope Ã— x.

- Intercept: predicted y when x is zero.
- Slope: expected change in predicted y for a one-unit increase in x.
- Residual: actual value minus predicted value.

Common evaluation measures:
- MAE: mean absolute error.
- MSE: mean squared error.
- RMSE: square root of mean squared error.
- R-squared: proportion of target variation explained by the fitted model, relative to a mean baseline under the usual definition.

A high R-squared does not establish causation or guarantee good predictions on new data. Evaluate on suitable held-out data.

## 5.18 A/B testing

A/B testing compares two versions of a product, feature, or process.

Example:
- Group A sees the existing recommendation layout.
- Group B sees a redesigned layout.
- Compare a defined outcome, such as click-through rate or completed purchases.

A sound experiment should:
1. Define one primary metric before starting.
2. Randomly assign eligible participants where possible.
3. Avoid exposing the same participant to conflicting groups.
4. Use an appropriate sample size.
5. Run for a suitable period.
6. Check for data quality and unintended effects.
7. Interpret statistical and practical significance together.

Do not stop an experiment early simply because a favorable p-value appears. Repeatedly checking results without a suitable sequential-testing plan can increase false-positive risk.

## 5.19 Using SciPy for statistical analysis

SciPy provides statistical distributions and hypothesis tests through \`scipy.stats\`.

Useful functions include:
- \`describe()\` for descriptive summaries.
- \`ttest_1samp()\` for a one-sample t-test.
- \`ttest_ind()\` for independent samples.
- \`ttest_rel()\` for paired samples.
- \`chi2_contingency()\` for categorical data.
- \`pearsonr()\` and \`spearmanr()\` for correlation.
- \`norm.cdf()\` and \`binom.pmf()\` for probability calculations.

Install the libraries:

\`pip install numpy pandas scipy matplotlib seaborn scikit-learn\`

## 5.20 Practical project: Analyze crop yield statistics

### Scenario
You are an ML engineer analyzing crop yield measurements. Your goal is to summarize the data, compare crop groups, measure relationships, and perform a statistical test.

### Dataset

| Crop | Yield |
|---|---:|
| Wheat | 3.2 |
| Wheat | 3.8 |
| Wheat | 4.0 |
| Wheat | 4.2 |
| Maize | 4.5 |
| Maize | 4.8 |
| Maize | 5.0 |
| Maize | 5.5 |

### Tasks
1. Calculate mean, median, standard deviation, and range.
2. Compare average yield between Wheat and Maize.
3. Calculate Pearson correlation between the sample index and yield.
4. Perform an independent two-sample t-test.
5. Interpret the p-value without claiming that statistical significance proves causation.

### Suggested workflow
- Load the observations into a Pandas DataFrame.
- Use \`groupby()\` to calculate crop summaries.
- Use SciPy for the statistical test.
- Visualize the two crop groups.
- Explain the results and limitations.

The small dataset is only for learning. Real agricultural conclusions require representative samples, suitable study design, and consideration of factors such as season, soil, rainfall, and region.

## 5.21 Knowledge check

1. What is the difference between a population and a sample?
2. Which measure of central tendency is less sensitive to extreme values?
3. What does standard deviation measure?
4. What is the difference between a parameter and a statistic?
5. What does a probability value of zero represent?
6. When is a binomial distribution appropriate?
7. What does a z-score describe?
8. What does the Central Limit Theorem explain?
9. What does a 95% confidence procedure mean?
10. What does a p-value represent?
11. What is a Type I error?
12. What is the difference between Pearson and Spearman correlation?
13. Why does correlation not prove causation?
14. What does MAE measure?
15. Why should A/B test participants be randomly assigned?

### Answer key

1. A population is the complete group; a sample is a subset.
2. Median.
3. The spread of observations around their mean.
4. A parameter describes a population; a statistic is calculated from a sample.
5. The event is impossible under the stated probability model.
6. For a fixed number of independent trials with the same probability of success and two possible outcomes per trial.
7. How many standard deviations a value is from the mean.
8. The approximate normality of the sampling distribution of the mean under suitable conditions as sample size increases.
9. A procedure that captures the true parameter in about 95% of repeated samples under its assumptions.
10. The probability, assuming the null hypothesis and test assumptions, of a result at least as extreme as the observed result.
11. Rejecting a true null hypothesis.
12. Pearson measures linear association; Spearman measures rank-based monotonic association.
13. Confounding variables, reverse direction, or coincidence may explain an association.
14. The average absolute prediction error.
15. To reduce systematic differences between groups and support a fair comparison.

### Module completion checklist

- [ ] Explain descriptive statistics and variability.
- [ ] Distinguish population, sample, parameter, and statistic.
- [ ] Explain probability and common distributions.
- [ ] Describe sampling distributions and the Central Limit Theorem.
- [ ] Interpret confidence intervals and hypothesis tests.
- [ ] Recognize Type I and Type II errors.
- [ ] Select an appropriate statistical test.
- [ ] Interpret correlation and regression carefully.
- [ ] Explain the purpose of A/B testing.
- [ ] Complete the crop yield statistics project.
`,
  code: `import numpy as np
import pandas as pd
from scipy import stats
import matplotlib.pyplot as plt

# Sample crop yield dataset
df = pd.DataFrame({
    "Crop": ["Wheat"] * 4 + ["Maize"] * 4,
    "Yield": [3.2, 3.8, 4.0, 4.2, 4.5, 4.8, 5.0, 5.5]
})

# Descriptive statistics
print("Overall summary:")
print(df["Yield"].describe().round(3))

print("\\nSummary by crop:")
print(df.groupby("Crop")["Yield"].agg(
    ["count", "mean", "median", "std", "min", "max"]
).round(3))

# Separate the two groups
wheat = df.loc[df["Crop"] == "Wheat", "Yield"]
maize = df.loc[df["Crop"] == "Maize", "Yield"]

# Welch's independent two-sample t-test
test_result = stats.ttest_ind(
    wheat,
    maize,
    equal_var=False
)

print("\\nWelch t-test:")
print("Statistic:", round(test_result.statistic, 4))
print("P-value:", round(test_result.pvalue, 4))

# Pearson correlation between observation order and yield
index = np.arange(1, len(df) + 1)
correlation, correlation_p = stats.pearsonr(index, df["Yield"])

print("\\nPearson correlation:")
print("Correlation:", round(correlation, 4))
print("P-value:", round(correlation_p, 4))

# Standard scores
df["Z_Score"] = stats.zscore(df["Yield"], ddof=0)
print("\\nStandard scores:")
print(df.round(3))

# Visual comparison
df.boxplot(column="Yield", by="Crop")
plt.title("Crop Yield Comparison")
plt.suptitle("")
plt.xlabel("Crop")
plt.ylabel("Yield")
plt.tight_layout()
plt.show()
`,
  language: "python",
  output: `Overall summary:
count    8.000
mean     4.375
std      0.766
min      3.200
25%      3.950
50%      4.350
75%      4.875
max      5.500

Summary by crop:
      count   mean  median    std  min  max
Crop
Maize     4  4.950   4.900  0.422  4.5  5.5
Wheat     4  3.800   3.900  0.432  3.2  4.2

Welch t-test:
Statistic: -4.0285
P-value: 0.0100

Pearson correlation:
Correlation: 0.9525
P-value: 0.0002

Interpretation:
- The sample mean is higher for Maize than Wheat.
- The Welch t-test gives a p-value of approximately 0.010.
- At a 0.05 significance level, this sample provides evidence of a difference in group means under the test assumptions.
- The correlation describes an association with observation order in this deliberately arranged dataset. It is not evidence of a causal relationship.
- The sample is very small and cannot support broad agricultural conclusions.`,
  tip: "Use statistics to quantify uncertainty, not just to produce numbers. Always check sampling quality, assumptions, effect sizes, and confidence intervals. A statistically significant result is not automatically important in practice, and correlation does not prove causation."
},

   
{
  title: "Module 6: Preparing Machine Learning Systems",
  content: `
# Module 6: Preparing Machine Learning Systems

## Learning objectives

By the end of this module, you should be able to:
- Convert business problems into machine learning problems.
- Define project scope, objectives, constraints, and success criteria.
- Evaluate existing business processes and identify ML opportunities.
- Select, collect, represent, and validate datasets.
- Analyze large datasets and understand data quality.
- Perform preprocessing and feature engineering.
- Understand data augmentation and its limitations.
- Plan model training, validation, evaluation, and deployment.
- Choose suitable evaluation metrics.

## 6.1 Introduction to ML system preparation

Machine learning preparation is the process of turning a real-world problem and available data into a well-defined ML project.

Before selecting an algorithm, an ML engineer should understand:
1. What problem needs to be solved?
2. Who will use the result?
3. What data is available?
4. What should the model predict?
5. How will success be measured?
6. What are the risks and constraints?
7. How will the model fit into the existing system?

A technically accurate model can still fail if it solves the wrong problem or cannot be used in the real workflow.

## 6.2 Understanding business objectives

Start with the business objective rather than choosing an algorithm.

Examples:
- Telecom: reduce customer churn.
- Agriculture: estimate crop yield.
- Banking: identify suspicious transactions.
- Retail: forecast product demand.
- Healthcare: support risk assessment.
- Education: predict which students may need additional support.

A business objective should describe the desired outcome, not just the technology.

Example:

Business objective: Reduce customer churn.

Possible ML objective: Predict the probability that an eligible customer will leave within the next 30 days.

The model output should help a business team decide which customers may benefit from retention support.

## 6.3 Translating a business problem into an ML problem

A useful problem definition includes:

- Business problem: the real-world issue.
- ML task: classification, regression, clustering, ranking, forecasting, or another task.
- Input features: information available to the model.
- Target: the value or category to predict.
- Prediction horizon: the period the prediction concerns.
- Users: people or systems consuming the prediction.
- Action: what happens after a prediction is made.

Example:

| Component | Churn prediction |
|---|---|
| Business problem | Customer loss |
| ML task | Binary classification |
| Inputs | Usage, complaints, tenure |
| Target | Churn: yes or no |
| Horizon | Next 30 days |
| Output | Churn probability |
| Action | Retention review |

The target definition must be precise. For example, define what counts as churn and how cancellations are recorded.

## 6.4 Defining project scope

Project scope establishes what the project will and will not deliver.

Define:
- Objectives and expected outcomes.
- Target users and stakeholders.
- Geographic or business coverage.
- Data sources and time period.
- Technical requirements.
- Budget and infrastructure constraints.
- Privacy, security, and legal requirements.
- Project milestones and responsibilities.

Example scope:

Build a prototype that predicts 30-day churn for eligible customers using historical customer records.

Out of scope:
- Automatically cancelling or changing customer subscriptions.
- Making unsupported claims about why an individual customer leaves.
- Deploying a production system before security and performance review.

A clear scope prevents uncontrolled expansion of project requirements.

## 6.5 Evaluating existing processes

Before building an ML solution, study how the task is currently performed.

Ask:
- Is the task already automated?
- Are employees making decisions manually?
- What tools and systems are currently used?
- What are the existing process costs?
- How long does each decision take?
- Where do errors or delays occur?
- Can a simpler rule-based solution solve the problem?

ML is not always necessary. A simple database query, business rule, or conventional software solution may be cheaper, easier to maintain, and more reliable.

## 6.6 Feasibility analysis

Evaluate whether the project is feasible across several dimensions.

1. Business feasibility: will the solution create useful value?
2. Data feasibility: is sufficient relevant data available?
3. Technical feasibility: can the system be developed and operated?
4. Operational feasibility: can users integrate the output into their work?
5. Legal and ethical feasibility: can the data be used appropriately?
6. Financial feasibility: are the costs justified?

Example: A churn model may be technically possible, but if customer cancellation records are unreliable, its predictions may not be useful.

## 6.7 Defining success criteria and KPIs

A successful ML project needs measurable criteria.

Business KPIs:
- Reduction in customer churn.
- Lower operating costs.
- Increased revenue.
- Faster processing time.
- Reduced manual workload.

ML metrics:
- Accuracy.
- Precision.
- Recall.
- F1-score.
- ROC-AUC.
- MAE.
- RMSE.
- R-squared.

Do not confuse a model metric with business impact.

For example, a churn model with high recall may identify many customers who will leave, but the retention campaign must still be cost-effective.

Define a baseline before model development. Compare the proposed system with the existing process or a simple baseline model.

## 6.8 Dataset selection

Dataset selection determines what information is available to solve the problem.

Potential sources:
- Internal databases.
- CSV and Excel files.
- Application logs.
- APIs.
- Public datasets.
- Sensors and IoT devices.
- Surveys and operational systems.
- Approved third-party data providers.

Evaluate each source for:
- Relevance to the business problem.
- Accuracy and completeness.
- Coverage of important groups.
- Collection period and freshness.
- Permissions and usage rights.
- Privacy and security.
- Update frequency.
- Cost and availability.

The largest dataset is not necessarily the best dataset. Relevant, representative, reliable data is more valuable than large quantities of unrelated records.

## 6.9 Understanding dataset representation

A dataset is commonly represented as a table:

- Rows: observations or records.
- Columns: variables or features.
- Feature: an input variable.
- Target: the value the model should predict.
- Identifier: a value used to identify a record.
- Metadata: information describing the dataset.

Common feature types:

1. Numerical:
   - Continuous: temperature, revenue, rainfall.
   - Discrete: number of complaints, number of orders.

2. Categorical:
   - Nominal: city, product category.
   - Ordinal: low, medium, high.

3. Date and time:
   - Transaction date, registration time, season.

4. Text:
   - Customer feedback, support messages.

5. Images, audio, and video:
   - Product photographs, speech recordings, video streams.

Each feature type may require a different preprocessing strategy.

## 6.10 Data collection and integration

Data collection gathers relevant observations from approved sources.

Important tasks:
- Identify authoritative sources.
- Document collection methods.
- Check access permissions.
- Record timestamps and source information.
- Establish unique identifiers.
- Integrate data using appropriate keys.
- Track dataset versions.
- Document transformations.

When joining datasets, verify that the join does not unintentionally duplicate records or introduce incorrect relationships.

Never assume that two columns with similar names represent the same business concept.

## 6.11 Data quality assessment

Check the dataset before training.

Important dimensions:

- Completeness: are required values present?
- Accuracy: do values reflect reality?
- Consistency: are formats and definitions consistent?
- Validity: do values follow expected rules?
- Uniqueness: are duplicate records present?
- Timeliness: is the information current enough?
- Representativeness: does the dataset cover the population of interest?

Example problems:
- Negative customer ages.
- Impossible temperature values.
- Duplicate transactions.
- Missing target labels.
- Different date formats.
- Incorrect currency units.

Data cleaning should be documented. Do not delete unusual values without understanding whether they represent errors or legitimate events.

## 6.12 Exploring and analyzing large datasets

Initial analysis helps identify patterns and problems.

Useful operations:
- Inspect row and column counts.
- Review data types.
- Calculate summary statistics.
- Count missing values.
- Check duplicates.
- Analyze category frequencies.
- Explore distributions.
- Examine correlations.
- Compare data across time periods and groups.

For large datasets:
- Read only required columns.
- Process data in chunks when appropriate.
- Use database queries for aggregation.
- Consider columnar formats such as Parquet.
- Use distributed processing when a single machine is insufficient.
- Track memory consumption and execution time.

A large dataset should be analyzed systematically rather than loaded into memory without planning.

## 6.13 Data validation

Data validation checks whether data follows expected rules.

Examples:
- Age must be within an allowed range.
- Customer ID must not be empty.
- Dates must follow the expected format.
- Yield must use a consistent unit.
- Categorical values must belong to approved categories.

Validation can happen:
1. At data ingestion.
2. During preprocessing.
3. Before model training.
4. During prediction.
5. After deployment through monitoring.

Training and production data should follow compatible schemas and definitions.

## 6.14 Data splitting and leakage prevention

Separate data into training, validation, and test sets.

- Training set: used to fit model parameters.
- Validation set: used for model selection and tuning.
- Test set: used for final, independent evaluation.

A common starting split is 70% training, 15% validation, and 15% testing, but the correct strategy depends on dataset size and problem type.

Important rules:
- Split data before fitting preprocessing transformations.
- Fit imputers, scalers, and encoders on training data only.
- Apply the fitted transformations to validation and test data.
- Keep related records in the same split when necessary.
- Use time-based splits for forecasting tasks.
- Use stratified splits when class balance needs to be preserved.

Data leakage occurs when information unavailable at prediction time influences model training or evaluation.

Examples:
- Using a future cancellation date to predict churn.
- Scaling the full dataset before splitting.
- Including a target-derived feature.
- Allowing records from the same customer into both training and test sets when that causes information leakage.

Leakage can make model performance look much better than it really is.

## 6.15 Data preprocessing

Preprocessing converts raw data into a suitable representation for machine learning.

Common operations:

1. Missing value handling:
   - Remove records when justified.
   - Impute numerical values using mean or median.
   - Impute categories using the most frequent value or a separate category.

2. Categorical encoding:
   - One-hot encoding.
   - Ordinal encoding when a meaningful order exists.

3. Feature scaling:
   - Standardization.
   - Min-max scaling.
   - Robust scaling.

4. Duplicate handling:
   - Detect and investigate repeated records.

5. Outlier handling:
   - Investigate unusual values.
   - Use suitable transformations or robust methods when justified.

6. Text preparation:
   - Normalize text.
   - Tokenize.
   - Remove or transform irrelevant content when appropriate.

Preprocessing choices should depend on the model, data distribution, and business context.

## 6.16 Feature engineering

Feature engineering creates or transforms input variables to make useful patterns easier for a model to learn.

Examples:
- Calculate customer tenure from registration date.
- Extract month and day of week from a timestamp.
- Calculate average monthly spending.
- Calculate number of complaints in the last 90 days.
- Create rainfall-to-temperature ratios where meaningful.
- Convert transaction timestamps into time-of-day features.

Good features should:
- Be available at prediction time.
- Have a clear definition.
- Avoid target leakage.
- Be reproducible.
- Be useful for the intended task.

Domain knowledge is important when designing features.

## 6.17 Feature selection

Feature selection identifies useful input variables and removes irrelevant or redundant ones.

Methods include:
- Domain knowledge.
- Correlation analysis.
- Variance threshold.
- Mutual information.
- Recursive feature elimination.
- Model-based feature importance.

Benefits:
- Reduced complexity.
- Faster training.
- Lower storage requirements.
- Potentially improved generalization.
- Easier interpretation.

Feature selection must be performed using training data only, with suitable validation.

## 6.18 Data augmentation

Data augmentation creates modified training examples to improve data variety.

Examples:
- Images: rotation, cropping, flipping, and brightness adjustments when label-preserving.
- Text: carefully controlled paraphrasing or approved synonym replacement.
- Audio: background noise or time shifting when appropriate.
- Time series: suitable windowing or domain-specific transformations.

Augmentation should preserve the meaning and correct label of each example.

Avoid transformations that create unrealistic observations or change the target.

Apply augmentation to training data, not the final test set.

## 6.19 Handling imbalanced datasets

Class imbalance occurs when one target category has far more observations than another.

Example: In fraud detection, legitimate transactions may greatly outnumber fraudulent transactions.

Possible techniques:
- Class weights.
- Random oversampling.
- Random undersampling.
- SMOTE, where its assumptions are suitable.
- Threshold adjustment.
- Appropriate evaluation metrics.

Accuracy can be misleading on imbalanced datasets.

Consider:
- Precision.
- Recall.
- F1-score.
- PR-AUC.
- Confusion matrix.
- Business costs of false positives and false negatives.

Resampling must be performed within the training process, not before splitting the complete dataset.

## 6.20 Planning model development

Before training, document:

- Prediction task.
- Input features.
- Target variable.
- Training data period.
- Validation strategy.
- Baseline approach.
- Candidate algorithms.
- Evaluation metrics.
- Compute requirements.
- Constraints and risks.
- Reproducibility requirements.

Candidate algorithms depend on the problem:

| Problem | Candidate models |
|---|---|
| Regression | Linear Regression, Random Forest Regressor |
| Classification | Logistic Regression, Random Forest Classifier |
| Clustering | K-Means, DBSCAN |
| Forecasting | Statistical and time-series models |
| Text classification | Naive Bayes, linear models, neural networks |

Start with a simple baseline. Add complexity only when it provides measurable value.

## 6.21 Model evaluation planning

Choose metrics that match the task and business objective.

Classification:
- Accuracy.
- Precision.
- Recall.
- F1-score.
- ROC-AUC.
- PR-AUC.

Regression:
- MAE.
- MSE.
- RMSE.
- R-squared.

Clustering:
- Silhouette score.
- Davies-Bouldin index.
- Domain-based validation.

Forecasting:
- MAE.
- RMSE.
- MAPE, when appropriate and when actual values are not zero or near zero.

Also consider:
- Performance across different user groups.
- Robustness to missing or noisy inputs.
- Prediction latency.
- Model size.
- Interpretability.
- Operational cost.

## 6.22 ML project documentation

Document the preparation process so another engineer can reproduce it.

A useful dataset and experiment record includes:
- Project objective.
- Dataset source and version.
- Collection dates.
- Feature definitions.
- Target definition.
- Cleaning decisions.
- Train/validation/test split strategy.
- Preprocessing steps.
- Evaluation metrics.
- Known limitations.
- Responsible data-use considerations.

Documentation is essential for debugging, auditing, maintenance, and collaboration.

## 6.23 Practical project: Prepare a customer churn dataset

### Scenario
A telecom company wants to predict whether a customer will leave.

You receive a small dataset containing:
- Tenure in months.
- Monthly charges.
- Number of complaints.
- Data usage.
- Contract type.
- Churn label.

### Tasks
1. Define the business and ML objectives.
2. Identify the target and input features.
3. Inspect missing values and data types.
4. Remove or investigate duplicate records.
5. Split the dataset into training and test sets.
6. Create a preprocessing pipeline.
7. Train a baseline classifier.
8. Evaluate precision, recall, F1-score, and ROC-AUC.
9. Document limitations and possible improvements.

### Expected deliverables
- Business problem statement.
- Dataset description.
- Data quality report.
- Preprocessing plan.
- Leakage-safe training pipeline.
- Evaluation report.
- Project documentation.

## 6.24 Knowledge check

1. Why should an ML project begin with a business objective?
2. What is the difference between a business problem and an ML task?
3. What should a project scope document contain?
4. Why might a rule-based solution be preferable to ML?
5. What is the difference between a feature and a target?
6. Name four dimensions of data quality.
7. Why is representative data important?
8. What is data leakage?
9. Why should preprocessing be fitted on training data only?
10. What is the purpose of a validation set?
11. What is feature engineering?
12. What is the difference between feature selection and feature engineering?
13. Give two examples of data augmentation.
14. Why can accuracy be misleading on imbalanced datasets?
15. Why should the test dataset remain independent?
16. What is a baseline model?
17. Why are project documentation and dataset versioning important?

### Answer key

1. To ensure the system solves a meaningful real-world problem.
2. A business problem describes the need; an ML task defines the prediction or learning approach.
3. Objectives, users, data, constraints, deliverables, and exclusions.
4. It may be simpler, cheaper, more reliable, and easier to maintain.
5. A feature is an input; the target is the value to predict.
6. Completeness, accuracy, consistency, validity, uniqueness, timeliness, or representativeness.
7. It helps the model generalize to the intended population.
8. It occurs when information unavailable at prediction time influences model development or evaluation.
9. To avoid information from validation or test data influencing training transformations.
10. To compare candidate models and tune choices without using the final test set.
11. Creating or transforming input variables to make useful patterns available to a model.
12. Engineering creates or transforms features; selection chooses a subset of existing features.
13. Image rotation and audio time shifting, when label-preserving.
14. A model can predict the majority class and still perform poorly on the minority class.
15. To provide an independent estimate of generalization.
16. A simple reference model used for comparison.
17. They support reproducibility, auditing, debugging, and maintenance.

### Module completion checklist

- [ ] Translate a business objective into an ML task.
- [ ] Define project scope and success criteria.
- [ ] Evaluate business and technical feasibility.
- [ ] Identify relevant dataset sources.
- [ ] Understand dataset structure and feature types.
- [ ] Assess data quality and validate records.
- [ ] Analyze large datasets efficiently.
- [ ] Prevent data leakage.
- [ ] Design preprocessing and feature engineering.
- [ ] Understand augmentation and class imbalance.
- [ ] Plan candidate models and evaluation metrics.
- [ ] Document the ML preparation workflow.
`,
  code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, roc_auc_score

# Example telecom customer dataset
df = pd.DataFrame({
    "tenure": [2, 5, 12, 24, 36, 8, 18, 30, 4, 42,
               14, 22, 7, 32, 28, 10, 48, 16, 20, 38],
    "monthly_charges": [90, 85, 70, 55, 45, 95, 65, 50, 100, 40,
                        75, 60, 88, 48, 52, 92, 42, 72, 58, 46],
    "complaints": [4, 3, 2, 0, 0, 5, 1, 0, 4, 0,
                   2, 1, 4, 0, 1, 3, 0, 2, 1, 0],
    "contract": ["Monthly", "Monthly", "Monthly", "Annual", "Annual",
                 "Monthly", "Annual", "Annual", "Monthly", "Annual",
                 "Monthly", "Annual", "Monthly", "Annual", "Annual",
                 "Monthly", "Annual", "Monthly", "Annual", "Annual"],
    "churn": [1, 1, 0, 0, 0, 1, 0, 0, 1, 0,
              0, 0, 1, 0, 0, 1, 0, 0, 0, 0]
})

# Separate inputs and target
X = df.drop(columns=["churn"])
y = df["churn"]

numeric_features = ["tenure", "monthly_charges", "complaints"]
categorical_features = ["contract"]

# Split before fitting preprocessing transformations
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)

# Build preprocessing pipelines
numeric_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])

categorical_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("encoder", OneHotEncoder(handle_unknown="ignore"))
])

preprocessor = ColumnTransformer([
    ("numeric", numeric_pipeline, numeric_features),
    ("categorical", categorical_pipeline, categorical_features)
])

# Combine preprocessing and model training
model = Pipeline([
    ("preprocessing", preprocessor),
    ("classifier", RandomForestClassifier(
        n_estimators=100,
        random_state=42,
        class_weight="balanced"
    ))
])

# Train only on training data
model.fit(X_train, y_train)

# Evaluate on independent test data
predictions = model.predict(X_test)
probabilities = model.predict_proba(X_test)[:, 1]

print("Training records:", len(X_train))
print("Testing records:", len(X_test))
print("\\nClassification report:")
print(classification_report(
    y_test,
    predictions,
    zero_division=0
))

# ROC-AUC requires both classes in the test set
if y_test.nunique() == 2:
    print("ROC-AUC:", round(
        roc_auc_score(y_test, probabilities), 3
    ))
else:
    print("ROC-AUC cannot be calculated: test set has one class.")

# Predict for a new customer
new_customer = pd.DataFrame([{
    "tenure": 3,
    "monthly_charges": 95,
    "complaints": 4,
    "contract": "Monthly"
}])

churn_probability = model.predict_proba(new_customer)[0, 1]
print("\\nNew customer churn probability:",
      round(churn_probability, 3))
`,
  language: "python",
  output: `Training records: 15
Testing records: 5

The classification report displays:
- Precision
- Recall
- F1-score
- Support

ROC-AUC: calculated from the test-set predictions.

New customer churn probability: calculated by the trained pipeline.

Important:
- The example uses a very small synthetic dataset for demonstration.
- Its evaluation metrics are not evidence of real-world performance.
- A production project needs a larger, representative dataset.
- The preprocessing pipeline is fitted only on training data.
- The test data remains separate from model fitting.
- The new customer's prediction is a model estimate, not a guarantee.`,
  tip: "The most important preparation habit is preventing data leakage. Split the data first, fit preprocessing only on training data, and use an independent test set for final evaluation. Start with a simple baseline before increasing model complexity."
},

    
{
  title: "Module 7: Machine Learning Foundations and Supervised Learning",
  content: `
# Module 7: Machine Learning Foundations and Supervised Learning

## Learning objectives

By the end of this module, you should be able to:
- Explain machine learning types and the supervised learning workflow.
- Distinguish regression from classification.
- Prepare training, validation, and test datasets.
- Apply cross-validation.
- Build models using Scikit-learn.
- Understand Linear Regression and Gradient Descent.
- Understand Logistic Regression and decision boundaries.
- Evaluate models using suitable metrics.
- Interpret confusion matrices, ROC curves, and AUC.

## 7.1 Introduction to machine learning

Machine learning is a field of artificial intelligence in which computer systems learn patterns from data to make predictions or decisions.

Instead of manually writing every rule, developers provide examples and learning algorithms that estimate patterns from those examples.

Examples:
- Predicting house prices.
- Classifying email as spam or legitimate.
- Predicting customer churn.
- Recognizing objects in images.
- Forecasting product demand.
- Detecting unusual transactions.

A trained model is not automatically intelligent or correct. Its usefulness depends on data quality, assumptions, evaluation, and how it is applied.

## 7.2 Types of machine learning

### Supervised learning

Learns from labeled examples containing input features and known target values.

Examples:
- Predicting crop yield.
- Classifying customer churn.
- Estimating delivery time.

### Unsupervised learning

Finds patterns in data without a supplied target label.

Examples:
- Customer segmentation.
- Clustering similar documents.
- Detecting unusual observations.

### Semi-supervised learning

Uses a combination of labeled and unlabeled data.

Example: Image classification where only a small portion of images have labels.

### Reinforcement learning

An agent learns through interactions with an environment, receiving rewards or penalties.

Examples:
- Robotics.
- Game-playing systems.
- Resource allocation.

## 7.3 The supervised learning workflow

A typical workflow:

1. Define the problem.
2. Collect relevant data.
3. Inspect and clean the dataset.
4. Identify features and target.
5. Split the dataset.
6. Build preprocessing steps.
7. Select a baseline algorithm.
8. Train the model.
9. Evaluate performance.
10. Tune model parameters.
11. Test the final model.
12. Deploy and monitor the system.

The workflow is iterative. Engineers often revisit earlier stages when they discover data problems or poor generalization.

## 7.4 Features, targets, and labels

- Feature: an input variable used by a model.
- Target: the output variable being predicted.
- Label: the known target value for a supervised training example.
- Observation: one record in a dataset.

Example:

| Tenure | Monthly charges | Complaints | Churn |
|---:|---:|---:|---|
| 12 | 70 | 2 | No |
| 3 | 95 | 5 | Yes |
| 24 | 55 | 0 | No |

Features: tenure, monthly charges, complaints.

Target: churn.

A feature must be available at the time the prediction is made. Information recorded only after the target event can cause data leakage.

## 7.5 Regression

Regression predicts a numerical value.

Examples:
- House price.
- Crop yield.
- Sales revenue.
- Temperature.
- Delivery duration.

Common regression algorithms:
- Linear Regression.
- Ridge Regression.
- Lasso Regression.
- Decision Tree Regressor.
- Random Forest Regressor.
- Gradient Boosting Regressor.

Regression predictions may be evaluated using MAE, MSE, RMSE, and R-squared.

## 7.6 Classification

Classification predicts a category or class.

Examples:
- Spam or not spam.
- Churn or no churn.
- Fraudulent or legitimate.
- Disease risk category.
- Image category.

Types:
- Binary classification: two classes.
- Multiclass classification: more than two mutually exclusive classes.
- Multilabel classification: one observation can have multiple labels.

Common algorithms:
- Logistic Regression.
- Decision Tree Classifier.
- Random Forest Classifier.
- K-Nearest Neighbors.
- Support Vector Machine.
- Naive Bayes.

Classification models may return class probabilities or decision scores, depending on the algorithm.

## 7.7 Training, validation, and test datasets

The dataset is separated to measure generalization.

### Training set
Used to fit model parameters.

### Validation set
Used to compare models, select hyperparameters, and make development decisions.

### Test set
Reserved for final evaluation after development decisions are complete.

A common starting point is:
- 70% training.
- 15% validation.
- 15% testing.

This is not a universal rule. Small datasets, grouped observations, time series, and imbalanced classes may need different splitting strategies.

Never repeatedly tune a model against the final test set. Doing so turns the test set into part of the development process.

## 7.8 Overfitting and underfitting

### Overfitting

A model learns training-specific patterns, including noise, and performs poorly on unseen data.

Signs:
- Excellent training performance.
- Much weaker validation or test performance.
- Excessive model complexity.

Possible solutions:
- Simplify the model.
- Use regularization.
- Collect more representative data.
- Use suitable cross-validation.
- Apply early stopping where supported.

### Underfitting

A model is too simple to capture important patterns.

Signs:
- Poor training performance.
- Poor validation performance.

Possible solutions:
- Use a more suitable algorithm.
- Improve features.
- Reduce excessive regularization.
- Train for an appropriate number of iterations.

The goal is good generalization, not perfect performance on training data.

## 7.9 Bias and variance

Bias describes error caused by overly restrictive model assumptions.

Variance describes how sensitive a model is to changes in training data.

A useful model balances both.

High bias may lead to underfitting. High variance may lead to overfitting.

Model complexity, data quantity, feature quality, and regularization all influence this balance.

## 7.10 Cross-validation

Cross-validation estimates how a model may perform on different subsets of data.

In K-fold cross-validation:
1. Divide the dataset into K folds.
2. Train on K−1 folds.
3. Evaluate on the remaining fold.
4. Repeat until every fold has been used for validation.
5. Aggregate the scores.

Common choices include 5-fold and 10-fold cross-validation.

Variants:
- Stratified K-fold: preserves class proportions where possible.
- Group K-fold: keeps related groups together.
- Time series split: respects chronological order.

Preprocessing should be included inside a Scikit-learn Pipeline so it is fitted independently within each training fold.

## 7.11 Introduction to Scikit-learn

Scikit-learn is a Python library for traditional machine learning.

Useful components:
- \`train_test_split()\` for splitting data.
- \`StandardScaler()\` for standardization.
- \`OneHotEncoder()\` for categorical features.
- \`Pipeline()\` for combining processing and modeling.
- \`LinearRegression()\` for regression.
- \`LogisticRegression()\` for classification.
- \`RandomForestClassifier()\` for classification.
- \`cross_val_score()\` for cross-validation.
- \`classification_report()\` for classification metrics.

Install:

\`pip install scikit-learn numpy pandas matplotlib\`

## 7.12 Linear Regression

Linear Regression models a relationship between input variables and a numerical target.

For simple linear regression:

y = b0 + b1x

Where:
- y: predicted output.
- b0: intercept.
- b1: slope.
- x: input feature.

For multiple regression:

y = b0 + b1x1 + b2x2 + ... + bnxn

The model estimates coefficients from training data.

Example: Predict crop yield using rainfall, temperature, and fertilizer quantity.

## 7.13 Cost functions and Mean Squared Error

A cost function measures how far model predictions are from actual values.

Mean Squared Error:

MSE = (1/n) × Σ(actual − predicted)²

Squaring errors gives larger errors more influence.

Other common loss functions include:
- Mean Absolute Error.
- Huber loss.
- Log loss for classification.

Training aims to find model parameters that minimize an appropriate objective function.

## 7.14 Gradient Descent

Gradient Descent is an optimization method used to update model parameters.

Basic process:
1. Initialize model parameters.
2. Calculate predictions.
3. Calculate loss.
4. Compute gradients.
5. Update parameters.
6. Repeat until a stopping condition is reached.

Update rule:

New parameter = Old parameter − Learning rate × Gradient.

Learning rate controls the size of each update.

- Too large: training may become unstable or fail to converge.
- Too small: training may be very slow.

Variants:
- Batch Gradient Descent.
- Stochastic Gradient Descent.
- Mini-batch Gradient Descent.

Many Scikit-learn models use optimized solvers rather than requiring engineers to implement Gradient Descent manually.

## 7.15 Logistic Regression

Logistic Regression is commonly used for classification.

It calculates a weighted combination of input features and transforms it using the sigmoid function.

Sigmoid:

σ(z) = 1 / (1 + e^(-z))

The output lies between 0 and 1 and can be interpreted as a model-estimated probability under the model's assumptions and calibration.

For binary classification, a threshold is used to convert the probability into a class prediction.

Example:
- Predicted probability = 0.82.
- Threshold = 0.50.
- Predicted class = positive.

The default threshold is not always appropriate. Business costs may justify another threshold.

## 7.16 Decision boundaries

A decision boundary separates regions assigned to different predicted classes.

For a simple two-feature classifier, the boundary can be visualized on a two-dimensional graph.

The shape depends on:
- The model.
- Input features.
- Learned parameters.
- Feature transformations.

Linear models create linear decision boundaries in their transformed feature space. More complex models can learn nonlinear boundaries.

## 7.17 Classification evaluation metrics

### Accuracy

Accuracy = Correct predictions / Total predictions.

It is useful when class distribution and error costs make overall correctness meaningful.

### Precision

Precision = TP / (TP + FP).

It measures the proportion of predicted positives that are actually positive.

### Recall

Recall = TP / (TP + FN).

It measures the proportion of actual positives correctly identified.

### F1-score

F1 is the harmonic mean of precision and recall.

F1 = 2 × Precision × Recall / (Precision + Recall).

Choose metrics based on the consequences of false positives and false negatives.

## 7.18 Confusion matrix

A confusion matrix compares predicted labels with actual labels.

For binary classification:

- True Positive (TP): positive correctly predicted.
- True Negative (TN): negative correctly predicted.
- False Positive (FP): negative incorrectly predicted as positive.
- False Negative (FN): positive incorrectly predicted as negative.

Example in fraud detection:
- FP: legitimate transaction flagged as fraud.
- FN: fraudulent transaction not detected.

A confusion matrix helps explain model errors beyond a single accuracy value.

## 7.19 ROC curve and AUC

The Receiver Operating Characteristic (ROC) curve plots:
- True Positive Rate on the vertical axis.
- False Positive Rate on the horizontal axis.

The curve is created by changing the classification threshold.

AUC means Area Under the ROC Curve.

Interpretation:
- 1.0: perfect ranking in the evaluated sample.
- 0.5: performance comparable to random ranking under standard assumptions.
- Below 0.5: potentially reversed ranking or other problems.

ROC-AUC evaluates ranking quality, not calibration or business value. For strongly imbalanced datasets, Precision-Recall curves may provide additional insight.

## 7.20 Regression evaluation metrics

### Mean Absolute Error

MAE = average of absolute prediction errors.

It is expressed in the same units as the target.

### Mean Squared Error

MSE = average of squared prediction errors.

It penalizes large errors more heavily.

### Root Mean Squared Error

RMSE = square root of MSE.

It is expressed in the target's units.

### R-squared

R-squared compares model error with a mean-prediction baseline.

It describes the proportion of target variation explained by the fitted model under the usual definition. It can be negative on test data when predictions perform worse than the baseline.

No single metric fully describes model quality.

## 7.21 Model selection and baseline comparison

Begin with a simple baseline.

Examples:
- Regression: predict the training-set mean.
- Classification: predict the majority class.
- Classification with meaningful features: Logistic Regression as an initial model.

Compare candidate models using:
- Appropriate validation scores.
- Generalization gap.
- Prediction latency.
- Interpretability.
- Memory and compute requirements.
- Operational complexity.

A more complicated model is not automatically a better choice.

## 7.22 Practical project: Predict customer churn

### Scenario

A telecom company wants to identify customers who may leave.

Dataset features:
- Tenure.
- Monthly charges.
- Number of complaints.
- Contract type.

Target:
- Churn: 0 or 1.

### Tasks

1. Inspect the dataset.
2. Separate input features and target.
3. Split the data using stratification.
4. Build a preprocessing pipeline.
5. Train Logistic Regression.
6. Generate predictions and probabilities.
7. Calculate precision, recall, F1-score, and ROC-AUC.
8. Display the confusion matrix.
9. Explain false positives and false negatives.
10. Compare results with a simple baseline.

### Project deliverables

- Clean dataset.
- Reproducible training pipeline.
- Trained classification model.
- Evaluation report.
- Confusion matrix.
- ROC curve.
- Written interpretation of model limitations.

## 7.23 Knowledge check

1. What is supervised learning?
2. What is the difference between regression and classification?
3. What are features and targets?
4. Why do we keep a test dataset separate?
5. What is overfitting?
6. What is underfitting?
7. What does cross-validation estimate?
8. What is the purpose of a Scikit-learn Pipeline?
9. What does the slope represent in simple Linear Regression?
10. What does a cost function measure?
11. What is the purpose of Gradient Descent?
12. What does the sigmoid function do?
13. What is a decision boundary?
14. What is the difference between precision and recall?
15. What does a false negative mean?
16. What does ROC-AUC measure?
17. Why can accuracy be misleading?
18. Why should a baseline model be built first?

### Answer key

1. Learning from labeled input-output examples.
2. Regression predicts numerical values; classification predicts categories.
3. Features are inputs; the target is the value being predicted.
4. To obtain an independent estimate of performance on unseen data.
5. Learning training-specific patterns that do not generalize.
6. Failing to capture important patterns because the model is too simple or constrained.
7. Expected performance across different data partitions.
8. To combine preprocessing and model steps consistently and reduce leakage.
9. Expected change in the predicted output for a one-unit increase in the input.
10. The disagreement between model predictions and actual values.
11. To iteratively update parameters in order to reduce the objective function.
12. It maps a real-valued input to a value between zero and one.
13. A boundary separating regions assigned to different classes.
14. Precision concerns predicted positives; recall concerns actual positives.
15. An actual positive observation predicted as negative.
16. Ranking ability across classification thresholds.
17. A majority-class prediction can achieve high accuracy while missing the important minority class.
18. To establish a simple reference point for measuring improvement.

### Module completion checklist

- [ ] Explain the types of machine learning.
- [ ] Describe the supervised learning workflow.
- [ ] Distinguish regression and classification.
- [ ] Explain training, validation, and test sets.
- [ ] Understand overfitting, underfitting, bias, and variance.
- [ ] Apply cross-validation.
- [ ] Build models with Scikit-learn.
- [ ] Explain Linear Regression and Gradient Descent.
- [ ] Explain Logistic Regression and decision boundaries.
- [ ] Calculate and interpret classification metrics.
- [ ] Interpret confusion matrices and ROC-AUC.
- [ ] Evaluate regression models.
- [ ] Complete the customer churn project.
`,
  code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report,
    roc_auc_score,
    RocCurveDisplay
)

# Create a reproducible synthetic classification dataset
X, y = make_classification(
    n_samples=1000,
    n_features=6,
    n_informative=4,
    n_redundant=1,
    n_classes=2,
    weights=[0.65, 0.35],
    random_state=42
)

# Split before fitting preprocessing
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# Create a preprocessing and classification pipeline
model = Pipeline([
    ("scaler", StandardScaler()),
    ("classifier", LogisticRegression(max_iter=1000))
])

# Cross-validation on training data only
cv_scores = cross_val_score(
    model,
    X_train,
    y_train,
    cv=5,
    scoring="f1"
)

print("Cross-validation F1 scores:",
      np.round(cv_scores, 3))
print("Mean CV F1:",
      round(cv_scores.mean(), 3))

# Train the final development model
model.fit(X_train, y_train)

# Evaluate once on the held-out test set
predictions = model.predict(X_test)
probabilities = model.predict_proba(X_test)[:, 1]

print("\\nTest accuracy:",
      round(accuracy_score(y_test, predictions), 3))
print("Precision:",
      round(precision_score(y_test, predictions), 3))
print("Recall:",
      round(recall_score(y_test, predictions), 3))
print("F1-score:",
      round(f1_score(y_test, predictions), 3))
print("ROC-AUC:",
      round(roc_auc_score(y_test, probabilities), 3))

print("\\nClassification report:")
print(classification_report(y_test, predictions))

print("Confusion matrix:")
print(confusion_matrix(y_test, predictions))

# Visualize ROC curve
RocCurveDisplay.from_predictions(y_test, probabilities)
plt.title("Logistic Regression ROC Curve")
plt.tight_layout()
plt.show()
`,
  language: "python",
  output: `The program produces:

1. Five cross-validation F1 scores.
2. Mean cross-validation F1 score.
3. Test accuracy.
4. Precision.
5. Recall.
6. F1-score.
7. ROC-AUC.
8. Classification report.
9. Confusion matrix.
10. ROC curve visualization.

Expected dataset split:
Training records: 800
Testing records: 200

Important:
- Exact metric values are generated by Scikit-learn.
- Results are reproducible with the stated random states and compatible library versions.
- The dataset is synthetic and is only intended for learning.
- Cross-validation uses training data only.
- The final test set is kept separate from model development.
- Strong synthetic-data performance does not guarantee real-world performance.`,
  tip: "Always evaluate models on data that was not used to fit them. Select precision, recall, F1, ROC-AUC, or regression metrics according to the real cost of prediction errors. Never use the final test set repeatedly to tune your model."
},

    

{
  title: "Module 8: Advanced Supervised Learning Algorithms",
  content: `
# Module 8: Advanced Supervised Learning Algorithms

## Learning objectives

By the end of this module, you should be able to:
- Explain Decision Trees and their splitting criteria.
- Understand Gini impurity and entropy.
- Control overfitting using pruning and regularization.
- Explain ensemble learning, Bagging, and Random Forest.
- Understand K-Nearest Neighbors and distance metrics.
- Explain Support Vector Machines and kernel methods.
- Compare supervised learning algorithms.
- Evaluate models using cross-validation and suitable metrics.

## 8.1 Introduction to advanced supervised learning

Advanced supervised learning algorithms can capture patterns that simple linear models may not represent effectively.

They are useful when:
- Relationships between features and targets are nonlinear.
- Different combinations of features influence predictions.
- Interactions between variables are important.
- A single model does not provide sufficient predictive performance.

No algorithm is best for every dataset. Model selection depends on data size, feature types, noise, interpretability, computational resources, and the business objective.

## 8.2 Decision Trees

A Decision Tree makes predictions by repeatedly splitting data according to feature conditions.

It consists of:
- Root node: the first decision.
- Internal node: a decision or split.
- Branch: the result of a decision.
- Leaf node: the final prediction.

Example:

A customer churn tree might ask:
1. Is customer tenure less than six months?
2. Is monthly spending above a threshold?
3. Has the customer submitted multiple complaints?

The final leaf predicts a class or numerical value.

Decision Trees are relatively easy to visualize and can model nonlinear relationships.

## 8.3 Classification and regression trees

Decision Trees support both classification and regression.

### Classification trees

Predict categories such as:
- Churn or no churn.
- Fraud or legitimate.
- Approved or rejected.

### Regression trees

Predict numerical values such as:
- Crop yield.
- House price.
- Delivery duration.

Classification trees use measures of class impurity. Regression trees commonly select splits that reduce prediction error, such as squared error.

## 8.4 Gini impurity

Gini impurity measures how mixed the classes are in a node.

Formula:

Gini = 1 − Σ(p_i²)

Where p_i is the proportion of observations belonging to class i.

Interpretation:
- Gini = 0: the node contains only one class.
- Higher values: the node contains a greater mixture of classes.

A split is useful when it reduces the weighted impurity of the child nodes.

For a binary classification problem with equal class proportions, Gini impurity is 0.5.

## 8.5 Entropy and information gain

Entropy measures uncertainty in a class distribution.

Formula:

Entropy = −Σ(p_i × log2(p_i))

Interpretation:
- Entropy = 0: all observations belong to one class.
- Higher entropy: greater uncertainty.

Information Gain measures the reduction in entropy after a split.

Information Gain = Parent entropy − Weighted child entropy.

A tree may select a split that produces greater information gain.

Gini and entropy often produce similar trees, but their numerical values and calculations differ.

## 8.6 Decision Tree splitting

At each node, a Decision Tree evaluates possible feature splits.

The algorithm:
1. Examines candidate features.
2. Evaluates possible split thresholds.
3. Calculates impurity or prediction error.
4. Chooses a suitable split.
5. Repeats until a stopping condition is reached.

Important parameters:
- \`max_depth\`: maximum tree depth.
- \`min_samples_split\`: minimum samples required to split a node.
- \`min_samples_leaf\`: minimum samples allowed in a leaf.
- \`max_features\`: number of features considered at a split.
- \`criterion\`: splitting criterion.

## 8.7 Decision Tree visualization

A trained tree can be visualized to understand its decisions.

Useful Scikit-learn tools:
- \`plot_tree()\`
- \`export_text()\`
- \`feature_importances_\`

Visualization can help identify:
- Important decision features.
- Split thresholds.
- Leaf predictions.
- Tree complexity.

Large trees may be difficult to interpret. Limit depth or display only important branches when needed.

## 8.8 Overfitting in Decision Trees

A deep tree can memorize individual training observations.

Symptoms:
- Very high training accuracy.
- Much lower validation accuracy.
- Many branches with few observations.

Ways to reduce overfitting:
- Limit tree depth.
- Increase minimum leaf size.
- Increase minimum samples required for splitting.
- Reduce the number of candidate features.
- Use cost-complexity pruning.
- Validate parameter choices using cross-validation.

A smaller tree may perform better on new data even if its training accuracy is lower.

## 8.9 Decision Tree pruning

Pruning reduces tree complexity.

### Pre-pruning

Stop growth before a tree becomes too complex.

Examples:
- Set \`max_depth\`.
- Increase \`min_samples_leaf\`.
- Increase \`min_samples_split\`.

### Post-pruning

Grow a tree and then remove branches that provide insufficient benefit.

Scikit-learn supports cost-complexity pruning through \`ccp_alpha\`.

Pruning should be selected using validation or cross-validation rather than the final test set.

## 8.10 Ensemble learning

Ensemble learning combines multiple models to produce a prediction.

The goal is to improve predictive performance, stability, or robustness.

Common ensemble methods:
- Bagging.
- Boosting.
- Random Forest.
- Voting.
- Stacking.

Ensembles can reduce certain types of errors, but they may require more computing resources and can be harder to interpret.

## 8.11 Bagging

Bagging means Bootstrap Aggregating.

Basic workflow:
1. Create multiple bootstrap samples from training data.
2. Train a separate model on each sample.
3. Combine model predictions.

For classification, predictions are commonly combined through voting.

For regression, predictions are commonly averaged.

Bagging can reduce variance, especially for unstable models such as Decision Trees.

Bootstrap samples are generated by sampling with replacement.

## 8.12 Random Forest

Random Forest is an ensemble of Decision Trees.

It introduces randomness through:
- Bootstrap samples of training observations.
- Random subsets of features considered at splits.

For classification, trees vote on the predicted class.

For regression, tree predictions are generally averaged.

Advantages:
- Captures nonlinear patterns.
- Handles feature interactions.
- Often works well with limited feature engineering.
- Provides feature importance estimates.
- Can reduce variance compared with a single tree.

Limitations:
- Larger memory and compute requirements.
- Less directly interpretable than a small tree.
- Feature importance can be misleading with correlated or high-cardinality features.

## 8.13 Random Forest hyperparameters

Important parameters:

- \`n_estimators\`: number of trees.
- \`max_depth\`: maximum depth of each tree.
- \`min_samples_split\`: minimum observations needed to split.
- \`min_samples_leaf\`: minimum observations in a leaf.
- \`max_features\`: features considered at each split.
- \`bootstrap\`: whether bootstrap samples are used.
- \`class_weight\`: class weighting for classification.

Tune parameters using training data and cross-validation.

More trees may improve stability but also increase training and prediction cost.

## 8.14 K-Nearest Neighbors

K-Nearest Neighbors (KNN) predicts using nearby observations.

For classification:
- Identify the K nearest training observations.
- Count their classes.
- Predict the majority class.

For regression:
- Identify the K nearest observations.
- Average their target values, or use a distance-weighted average.

KNN is a non-parametric, instance-based learning method.

It does not build a conventional compact model during training. Instead, it retains training observations for prediction.

## 8.15 Distance metrics

KNN depends on a distance measure.

### Euclidean distance

Straight-line distance:

d = √Σ(x_i − y_i)²

### Manhattan distance

Sum of absolute coordinate differences:

d = Σ|x_i − y_i|

### Minkowski distance

A generalized family that includes Euclidean and Manhattan distance for particular parameter values.

The choice of metric depends on feature representation and the problem.

## 8.16 Choosing K and scaling features

The value of K affects model behavior.

- Small K: more sensitive to noise and local variations.
- Large K: smoother decisions but may miss local patterns.

Select K using cross-validation.

Feature scaling is important because features with larger numerical ranges can dominate distance calculations.

Common transformations:
- StandardScaler.
- MinMaxScaler.
- RobustScaler.

Fit the scaler on training data only. Include it in a Pipeline to prevent leakage during cross-validation.

## 8.17 Strengths and limitations of KNN

Advantages:
- Simple to understand.
- Can model nonlinear boundaries.
- Minimal assumptions about the data distribution.
- Supports classification and regression.

Limitations:
- Prediction can be expensive on large datasets.
- Sensitive to feature scaling.
- Sensitive to irrelevant features.
- Performance can degrade in high-dimensional spaces.
- Requires suitable distance metrics.

## 8.18 Support Vector Machines

Support Vector Machines (SVMs) are supervised learning algorithms used for classification and regression.

For classification, an SVM attempts to find a decision boundary that separates classes with a large margin.

Important concepts:
- Hyperplane: the decision boundary.
- Margin: distance between the boundary and the nearest observations.
- Support vectors: observations that help define the boundary.
- Regularization: controls the trade-off between margin size and classification errors.

SVMs can be effective in high-dimensional feature spaces.

## 8.19 Linear SVM

A linear SVM uses a linear decision boundary.

It is suitable when classes can be separated reasonably well using a linear boundary or when a linear approximation performs well.

The parameter C controls regularization:
- Smaller C: stronger regularization and a wider tolerance for training errors.
- Larger C: less regularization and greater emphasis on classifying training observations correctly.

The best value should be selected through validation.

## 8.20 Kernel methods

Kernel methods allow SVMs to model nonlinear relationships by using kernel functions.

Common kernels:
- Linear.
- Polynomial.
- Radial Basis Function (RBF).
- Sigmoid.

The RBF kernel is widely used for nonlinear classification.

Important parameters:
- C: regularization strength.
- gamma: influence of individual training observations for RBF and related kernels.
- degree: polynomial degree for a polynomial kernel.

A large gamma can create highly localized decision boundaries and may increase overfitting.

## 8.21 SVM strengths and limitations

Advantages:
- Effective in high-dimensional spaces.
- Can model nonlinear patterns using kernels.
- Often useful for smaller and medium-sized datasets.
- Margin-based learning can provide strong generalization.

Limitations:
- Kernel selection and tuning can be difficult.
- Training may be expensive for large datasets.
- Feature scaling is important.
- Probability estimates may require additional calibration.
- Less directly interpretable than a small Decision Tree.

## 8.22 Comparing supervised algorithms

| Algorithm | Strength | Limitation |
|---|---|---|
| Decision Tree | Interpretable, nonlinear | Can overfit |
| Random Forest | Stable ensemble | Higher resource usage |
| KNN | Simple, flexible | Slow prediction on large data |
| Linear SVM | Effective linear boundary | Limited nonlinear flexibility |
| RBF SVM | Nonlinear classification | Parameter tuning required |
| Logistic Regression | Interpretable baseline | Linear decision boundary |

Model performance depends on the dataset and evaluation design. Never choose an algorithm solely because it is popular.

## 8.23 Hyperparameter tuning

Hyperparameters are settings chosen before or during model selection rather than learned directly as ordinary model coefficients.

Examples:
- Tree depth.
- Number of trees.
- K in KNN.
- SVM C and gamma.
- Number of features considered at a split.

Methods:
- GridSearchCV.
- RandomizedSearchCV.
- Manual search guided by validation.

Use pipelines and cross-validation. Keep the final test set untouched until model selection is complete.

## 8.24 Practical project: Compare supervised classifiers

### Scenario

Build models to classify a synthetic customer-risk dataset.

Train:
1. Decision Tree.
2. Random Forest.
3. K-Nearest Neighbors.
4. Linear SVM.
5. RBF SVM.

Tasks:
- Generate a dataset.
- Split into training and test sets.
- Use consistent preprocessing.
- Train each classifier.
- Compare accuracy, precision, recall, and F1-score.
- Evaluate ROC-AUC when both classes are present.
- Compare cross-validation scores.
- Identify the best model for the chosen metric.
- Explain why that model may or may not be appropriate for production.

## 8.25 Knowledge check

1. What is a Decision Tree?
2. What does a leaf node represent?
3. What does Gini impurity measure?
4. What is entropy?
5. What is information gain?
6. Why can deep trees overfit?
7. What is the difference between pre-pruning and post-pruning?
8. What is ensemble learning?
9. What does Bagging do?
10. How does Random Forest introduce randomness?
11. What does KNN use to make predictions?
12. Why is feature scaling important for KNN?
13. What happens when K is very small?
14. What is a support vector?
15. What is the margin in an SVM?
16. What is a kernel function?
17. What does C control in SVM?
18. Why should hyperparameters be tuned using validation or cross-validation?
19. Why should the final test set remain untouched?
20. Is one supervised algorithm always best for every dataset?

### Answer key

1. A model that makes predictions through sequential feature-based decisions.
2. A final prediction.
3. Class mixture within a node.
4. Uncertainty in a class distribution.
5. Reduction in entropy after a split.
6. They may memorize noise and individual training observations.
7. Pre-pruning limits growth; post-pruning removes branches after tree growth.
8. Combining multiple models.
9. Trains models on bootstrap samples and combines their predictions.
10. By sampling observations and considering random feature subsets.
11. Labels or target values of nearby training observations.
12. Features with larger scales can dominate distance calculations.
13. Predictions become sensitive to individual observations and noise.
14. A training observation that helps define the SVM decision boundary.
15. The distance between the decision boundary and the nearest relevant observations.
16. A function that enables nonlinear relationships to be modeled through kernel-based calculations.
17. The regularization trade-off between margin size and training errors.
18. To estimate generalization without using the final test data for tuning.
19. To preserve an independent final performance estimate.
20. No. The best algorithm depends on the dataset, objective, and constraints.

### Module completion checklist

- [ ] Explain Decision Trees.
- [ ] Understand Gini impurity and entropy.
- [ ] Explain tree splitting and pruning.
- [ ] Understand ensemble learning and Bagging.
- [ ] Explain Random Forest.
- [ ] Apply KNN and distance metrics.
- [ ] Understand feature scaling and K selection.
- [ ] Explain SVM and support vectors.
- [ ] Understand linear and nonlinear kernels.
- [ ] Tune hyperparameters using cross-validation.
- [ ] Compare supervised algorithms.
- [ ] Complete the classifier comparison project.
`,
  code: `import numpy as np
import pandas as pd

from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.svm import SVC
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score
)

# Generate a reproducible synthetic dataset
X, y = make_classification(
    n_samples=1200,
    n_features=10,
    n_informative=6,
    n_redundant=2,
    weights=[0.60, 0.40],
    random_state=42
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# Define candidate models
models = {
    "Decision Tree": Pipeline([
        ("model", DecisionTreeClassifier(
            max_depth=5,
            random_state=42
        ))
    ]),
    "Random Forest": Pipeline([
        ("model", RandomForestClassifier(
            n_estimators=150,
            max_depth=8,
            random_state=42
        ))
    ]),
    "KNN": Pipeline([
        ("scaler", StandardScaler()),
        ("model", KNeighborsClassifier(n_neighbors=7))
    ]),
    "Linear SVM": Pipeline([
        ("scaler", StandardScaler()),
        ("model", SVC(kernel="linear", probability=True))
    ]),
    "RBF SVM": Pipeline([
        ("scaler", StandardScaler()),
        ("model", SVC(kernel="rbf", probability=True))
    ])
}

results = []

for name, model in models.items():
    # Cross-validation uses training data only
    cv_scores = cross_val_score(
        model,
        X_train,
        y_train,
        cv=5,
        scoring="f1"
    )

    # Fit on the full training partition
    model.fit(X_train, y_train)

    predictions = model.predict(X_test)
    probabilities = model.predict_proba(X_test)[:, 1]

    results.append({
        "Model": name,
        "CV F1": cv_scores.mean(),
        "Accuracy": accuracy_score(y_test, predictions),
        "Precision": precision_score(
            y_test, predictions, zero_division=0
        ),
        "Recall": recall_score(
            y_test, predictions, zero_division=0
        ),
        "F1": f1_score(
            y_test, predictions, zero_division=0
        ),
        "ROC-AUC": roc_auc_score(y_test, probabilities)
    })

results_df = pd.DataFrame(results)

print("Model comparison:")
print(results_df.round(3).to_string(index=False))

print("\\nTraining records:", len(X_train))
print("Testing records:", len(X_test))

best_model = results_df.loc[
    results_df["CV F1"].idxmax(), "Model"
]

print("\\nBest model by mean CV F1:", best_model)

print("\\nRemember:")
print("- Model comparisons use the same training and test partitions.")
print("- Scaling is fitted inside the training pipeline.")
print("- Cross-validation scores are calculated on training data.")
print("- The test set is not used to select hyperparameters.")
`,
  language: "python",
  output: `The program produces a comparison table containing:

Model | CV F1 | Accuracy | Precision | Recall | F1 | ROC-AUC

Candidate algorithms:
- Decision Tree
- Random Forest
- K-Nearest Neighbors
- Linear SVM
- RBF SVM

Expected dataset split:
Training records: 960
Testing records: 240

The program also displays:
- Mean cross-validation F1 for each model.
- Test-set classification metrics.
- The model with the highest mean cross-validation F1.

Important:
- Exact scores depend on the generated dataset and Scikit-learn version.
- The dataset is synthetic and is for educational purposes.
- The best model is selected using training cross-validation, not test performance.
- The test metrics provide a final comparison after model selection.
- Production selection should also consider latency, interpretability, reliability, and operating cost.`,
  tip: "Do not select a model only by its test accuracy. Use cross-validation for model selection, evaluate the final model on an independent test set, and compare computational cost and interpretability before production deployment."
},

    
{
  title: "Module 9: Unsupervised Learning and Clustering",
  content: `
# Module 9: Unsupervised Learning and Clustering

## Learning objectives

By the end of this module, you should be able to:
- Explain unsupervised learning and its applications.
- Understand clustering and distance measures.
- Implement K-Means clustering and the Elbow Method.
- Understand hierarchical and agglomerative clustering.
- Interpret dendrograms and linkage methods.
- Explain the curse of dimensionality.
- Apply dimensionality reduction using PCA.
- Understand t-SNE and UMAP.
- Detect anomalies using statistical and ML methods.
- Apply DBSCAN and Isolation Forest.
- Use clustering for customer segmentation and fraud analysis.

## 9.1 Introduction to unsupervised learning

Unsupervised learning discovers patterns and structure in data without relying on supplied target labels.

Unlike supervised learning, the training dataset does not contain a target that tells the algorithm the correct answer for each observation.

Common applications:
- Customer segmentation.
- Product grouping.
- Document clustering.
- Network traffic analysis.
- Anomaly detection.
- Image organization.
- Exploratory data analysis.

Unsupervised learning is often used to understand data before building a supervised prediction model.

## 9.2 Types of unsupervised learning

Major approaches include:

1. Clustering: groups observations according to similarity.
2. Dimensionality reduction: represents data using fewer dimensions.
3. Anomaly detection: identifies observations that differ from expected patterns.
4. Association analysis: identifies items or events that frequently occur together.

Examples:
- Clustering customers based on spending.
- Reducing image features before visualization.
- Detecting unusual network connections.
- Finding products frequently purchased together.

## 9.3 Understanding clustering

Clustering divides observations into groups called clusters.

Observations in the same cluster should be relatively similar according to the selected representation and distance or similarity measure.

Examples:
- Customers with similar buying behavior.
- Crops with similar environmental conditions.
- News articles about similar subjects.
- Network devices with similar usage patterns.

Clustering does not automatically reveal meaningful business categories. Engineers must interpret and validate the resulting groups.

## 9.4 Feature preparation for clustering

Clustering is sensitive to how features are represented.

Preparation may include:
- Removing irrelevant identifiers.
- Handling missing values.
- Encoding categorical variables.
- Scaling numerical variables.
- Removing or investigating extreme observations.
- Selecting relevant features.

For example, customer spending may range from 10 to 100,000, while complaint counts range from 0 to 10.

Without suitable scaling, spending may dominate distance calculations.

Use preprocessing appropriate to the feature types and algorithm.

## 9.5 Distance and similarity measures

Distance measures quantify how different two observations are.

### Euclidean distance

Straight-line distance:

d = √Σ(x_i − y_i)²

### Manhattan distance

Sum of absolute differences:

d = Σ|x_i − y_i|

### Minkowski distance

A general distance family that includes Euclidean and Manhattan distance for specific parameter choices.

### Cosine similarity

Measures the angle between two vectors:

Cosine similarity = (A · B) / (||A|| × ||B||)

Cosine similarity is useful for text and high-dimensional vector representations where direction matters more than magnitude.

The right measure depends on the data and clustering method.

## 9.6 K-Means clustering

K-Means partitions observations into K clusters.

Basic workflow:
1. Select the number of clusters K.
2. Initialize K centroids.
3. Assign each observation to its nearest centroid.
4. Recalculate each centroid using the assigned observations.
5. Repeat until assignments or centroids stabilize.

The objective is to minimize within-cluster squared distances.

Advantages:
- Easy to understand.
- Efficient for many datasets.
- Works well when clusters are reasonably compact and separated.

Limitations:
- K must be chosen.
- Sensitive to initialization.
- Sensitive to feature scaling and outliers.
- May struggle with non-spherical clusters or unequal densities.

## 9.7 Choosing K

Selecting K is an important part of K-Means.

Common approaches:

1. Domain knowledge.
2. Elbow Method.
3. Silhouette analysis.
4. Stability across repeated runs.
5. Business usefulness.

No single method automatically identifies the correct number of clusters.

Compare multiple choices and inspect the resulting groups.

## 9.8 Elbow Method

The Elbow Method compares the within-cluster sum of squares across different K values.

This value is often called inertia in Scikit-learn.

Process:
1. Fit K-Means for several K values.
2. Record inertia for each model.
3. Plot K against inertia.
4. Look for a point where further reductions become smaller.

The bend in the curve may suggest a useful K.

The elbow can be ambiguous. It should be combined with other evaluation methods and domain interpretation.

## 9.9 Silhouette score

The silhouette score evaluates how well observations fit their assigned clusters compared with neighboring clusters.

It ranges from -1 to +1.

- Near +1: observations are generally closer to their own cluster.
- Near 0: clusters may overlap.
- Below 0: observations may be closer to another cluster.

A high average silhouette score can indicate useful separation, but it does not guarantee that clusters have business meaning.

## 9.10 K-Means initialization and reproducibility

K-Means can converge to different local solutions depending on centroid initialization.

Scikit-learn provides \`n_init\` to run multiple initializations and choose a good result.

Use:
- \`random_state\` for reproducibility.
- \`n_init\` for multiple starts.
- \`max_iter\` to control iterations.
- \`tol\` to control convergence tolerance.

K-Means is sensitive to feature scaling and outliers, so preprocessing is important.

## 9.11 Hierarchical clustering

Hierarchical clustering builds a hierarchy of clusters.

Two main approaches:

### Agglomerative clustering

Bottom-up approach:
- Start with each observation as its own cluster.
- Merge the closest clusters.
- Continue until the desired number of clusters or a stopping condition is reached.

### Divisive clustering

Top-down approach:
- Start with all observations in one cluster.
- Repeatedly divide clusters into smaller groups.

Agglomerative clustering is commonly used in practical applications.

## 9.12 Dendrograms

A dendrogram is a tree-like diagram showing how hierarchical clusters are merged.

It helps visualize:
- Which observations or clusters merge.
- The order of merging.
- The distance at which clusters combine.

A horizontal cut through a dendrogram can produce a chosen number of clusters.

Dendrograms become difficult to read for very large datasets.

## 9.13 Linkage methods

Linkage defines how the distance between clusters is calculated.

Common methods:

- Single linkage: minimum distance between members of two clusters.
- Complete linkage: maximum distance between members.
- Average linkage: average pairwise distance.
- Ward linkage: merges clusters to minimize the increase in within-cluster variance.

Different linkage methods can produce different cluster structures.

Ward linkage is commonly used with Euclidean distance.

## 9.14 Hierarchical clustering strengths and limitations

Advantages:
- Produces a hierarchy of clusters.
- Dendrograms help visualize relationships.
- Does not always require choosing the final number of clusters before fitting.

Limitations:
- Can be computationally expensive.
- Sensitive to distance and linkage choices.
- Early merges are generally not undone in standard agglomerative clustering.
- Large datasets can make dendrograms difficult to interpret.

## 9.15 Curse of dimensionality

The curse of dimensionality describes challenges that arise as the number of features increases.

In high-dimensional spaces:
- Data becomes sparse.
- Distance measures may become less informative.
- More observations may be required.
- Computation can become more expensive.
- Models may overfit or become difficult to interpret.

Possible responses:
- Feature selection.
- Dimensionality reduction.
- Domain-based feature engineering.
- Regularization where appropriate.
- Collecting more representative data.

Adding more features does not always improve a clustering result.

## 9.16 Dimensionality reduction

Dimensionality reduction represents data using fewer variables while attempting to preserve useful information.

Benefits:
- Easier visualization.
- Lower computational cost.
- Reduced noise or redundancy in some cases.
- Potentially simpler downstream analysis.

Two major categories:

1. Feature selection: retain a subset of existing features.
2. Feature extraction: create new lower-dimensional representations.

PCA, t-SNE, and UMAP are examples of feature extraction methods.

## 9.17 Principal Component Analysis (PCA)

PCA is a linear dimensionality reduction technique.

It identifies directions, called principal components, that capture decreasing amounts of variance in the data.

Important concepts:
- Principal component: a direction formed from a linear combination of original features.
- Explained variance: variance captured by a component.
- Explained variance ratio: proportion of total variance captured.
- Components: new transformed variables.

PCA is often applied after centering and, when appropriate, scaling numerical features.

PCA does not guarantee that all important business information or class separation is preserved.

## 9.18 PCA workflow

A common workflow:

1. Select numerical features.
2. Handle missing values.
3. Standardize features when their scales differ.
4. Fit PCA on the training data or intended analysis dataset.
5. Examine explained variance ratios.
6. Choose a suitable number of components.
7. Transform observations.
8. Visualize or use the transformed data.

For a predictive pipeline, fit PCA only on training data and apply the fitted transformation to validation and test data.

## 9.19 Eigenvalues and eigenvectors

PCA is mathematically related to eigenvalues and eigenvectors of a covariance or correlation matrix.

- Eigenvector: a direction in feature space.
- Eigenvalue: the amount of variance associated with that direction.

Larger eigenvalues correspond to components that explain more variance.

PCA orders components from greatest to least explained variance.

An eigenvector's sign can be reversed without changing the underlying principal direction.

## 9.20 t-SNE

t-Distributed Stochastic Neighbor Embedding (t-SNE) is a nonlinear dimensionality reduction method commonly used to visualize high-dimensional data in two or three dimensions.

It aims to preserve local neighborhood relationships.

Useful for:
- Exploring image embeddings.
- Visualizing text representations.
- Inspecting clusters.
- Exploring high-dimensional feature spaces.

Limitations:
- Computationally demanding on large datasets.
- Results depend on parameters and initialization.
- Distances between widely separated groups may not represent original global distances.
- Different runs may produce different visual layouts.

t-SNE is primarily an exploratory visualization tool, not proof that natural clusters exist.

## 9.21 UMAP

Uniform Manifold Approximation and Projection (UMAP) is another nonlinear dimensionality reduction technique.

It is used for:
- High-dimensional visualization.
- Exploring neighborhood structure.
- Preparing embeddings for exploratory analysis.
- Some downstream learning workflows.

Important parameters include:
- \`n_neighbors\`.
- \`min_dist\`.
- \`n_components\`.
- \`metric\`.

UMAP often provides useful visualizations efficiently, but its results still depend on parameters and should not be interpreted as definitive evidence of cluster structure.

## 9.22 Anomaly detection

Anomaly detection identifies observations that differ substantially from expected patterns.

Examples:
- Fraudulent transactions.
- Unusual network traffic.
- Sensor failures.
- Abnormal manufacturing measurements.
- Unexpected system behavior.

Types:
- Point anomalies: individual unusual observations.
- Contextual anomalies: unusual observations in a particular context.
- Collective anomalies: unusual patterns involving a group of observations.

An anomaly is not necessarily an error or fraudulent event. It requires investigation.

## 9.23 Statistical outlier detection

Simple approaches include:

### Z-score method

z = (x − mean) / standard deviation.

Values with large absolute z-scores may be unusual under suitable distribution assumptions.

### IQR method

IQR = Q3 − Q1.

Potential outliers are often identified below:

Q1 − 1.5 × IQR

or above:

Q3 + 1.5 × IQR.

These methods are useful for exploration but may be inappropriate for every distribution or multivariate dataset.

## 9.24 Isolation Forest

Isolation Forest is an anomaly detection algorithm.

It isolates observations through randomly selected features and split values.

Unusual observations can often be isolated using fewer splits than typical observations.

Important parameters:
- \`n_estimators\`: number of isolation trees.
- \`max_samples\`: number of observations sampled for each tree.
- \`contamination\`: expected proportion of outliers, when specified.
- \`random_state\`: reproducibility.

In Scikit-learn:
- \`predict()\` returns 1 for inliers and -1 for outliers.
- \`decision_function()\` provides anomaly-related scores.

The contamination setting is a modeling assumption, not a verified fraud rate.

## 9.25 DBSCAN clustering

DBSCAN stands for Density-Based Spatial Clustering of Applications with Noise.

It groups observations in dense regions and identifies sparse observations as noise.

Important parameters:

- \`eps\`: neighborhood radius.
- \`min_samples\`: minimum number of observations required to form a dense region.

DBSCAN identifies:
- Core points.
- Border points.
- Noise points.

Advantages:
- Does not require a predefined number of clusters.
- Can find irregularly shaped clusters.
- Can identify noise.

Limitations:
- Sensitive to parameter choices.
- Can struggle with clusters having very different densities.
- Distance calculations become challenging in high dimensions.
- Feature scaling is important.

## 9.26 Comparing clustering algorithms

| Algorithm | Main idea | Limitation |
|---|---|---|
| K-Means | Centroid-based grouping | Requires K |
| Agglomerative | Hierarchical merging | Can be expensive |
| DBSCAN | Density-based grouping | Sensitive to density parameters |
| Gaussian Mixture Model | Probabilistic component modeling | Requires distribution assumptions |

The best method depends on cluster shape, density, data scale, noise, and the purpose of the analysis.

## 9.27 Customer segmentation use case

A retailer wants to group customers using:
- Annual spending.
- Purchase frequency.
- Average order value.
- Customer tenure.

A clustering workflow:

1. Define the segmentation objective.
2. Select relevant features.
3. Inspect missing values and unusual observations.
4. Scale numerical variables.
5. Fit several clustering approaches.
6. Compare silhouette scores and cluster sizes.
7. Profile each group.
8. Give groups descriptive business labels only after examining their behavior.

Possible interpretations:
- Frequent low-spend customers.
- Occasional high-value customers.
- New customers.
- Long-term high-value customers.

Cluster labels are interpretations, not outputs directly guaranteed by the algorithm.

## 9.28 Practical project: Customer segmentation and anomaly detection

### Scenario

Build an unsupervised learning workflow using synthetic customer data.

Tasks:
1. Generate customer spending and frequency observations.
2. Standardize the features.
3. Apply K-Means.
4. Compare different K values using inertia and silhouette score.
5. Visualize clusters using PCA.
6. Apply DBSCAN.
7. Apply Isolation Forest.
8. Identify possible anomalous observations.
9. Compare algorithm behavior.
10. Document limitations and business interpretations.

### Expected deliverables

- Cleaned customer dataset.
- Scaled feature matrix.
- K-Means cluster assignments.
- Elbow chart.
- Silhouette score comparison.
- PCA visualization.
- DBSCAN results.
- Isolation Forest anomaly flags.
- Short segmentation report.

## 9.29 Knowledge check

1. What is unsupervised learning?
2. How does clustering differ from classification?
3. What is a distance metric?
4. How does K-Means work?
5. Why should features often be scaled before K-Means?
6. What is inertia?
7. What is the Elbow Method?
8. What does a silhouette score measure?
9. What is agglomerative clustering?
10. What is a dendrogram?
11. Name two linkage methods.
12. What is the curse of dimensionality?
13. What does PCA attempt to preserve?
14. What do eigenvalues represent in PCA?
15. What is t-SNE commonly used for?
16. What is one limitation of interpreting t-SNE plots?
17. What is UMAP?
18. What is an anomaly?
19. How does Isolation Forest identify unusual observations?
20. What do eps and min_samples control in DBSCAN?
21. Does DBSCAN require a predefined number of clusters?
22. Why should cluster results be interpreted using domain knowledge?

### Answer key

1. Learning patterns from data without supplied target labels.
2. Clustering discovers groups; classification predicts predefined classes using labeled examples.
3. A measure of dissimilarity between observations.
4. It assigns observations to centroids and repeatedly updates centroids.
5. Features with large numerical scales can dominate distance calculations.
6. The within-cluster sum of squared distances in K-Means.
7. A method that looks for a bend in the inertia-versus-K curve.
8. How well observations fit their assigned clusters compared with neighboring clusters.
9. A bottom-up method that repeatedly merges clusters.
10. A tree diagram showing hierarchical cluster merges.
11. Single, complete, average, or Ward linkage.
12. Difficulties caused by increasing feature dimensions, such as sparse data and less informative distances.
13. Directions of high variance.
14. The variance associated with principal components.
15. Visualizing high-dimensional data in two or three dimensions.
16. Global distances and cluster sizes may not reflect the original high-dimensional geometry.
17. A nonlinear dimensionality reduction method.
18. An observation that differs from expected patterns.
19. By isolating observations through random feature-based splits.
20. Neighborhood radius and minimum neighborhood observations.
21. No.
22. To determine whether discovered groups are meaningful and useful for the actual problem.

### Module completion checklist

- [ ] Explain unsupervised learning.
- [ ] Understand clustering and distance measures.
- [ ] Implement K-Means.
- [ ] Apply the Elbow Method.
- [ ] Calculate silhouette scores.
- [ ] Understand hierarchical clustering.
- [ ] Interpret dendrograms and linkage methods.
- [ ] Explain the curse of dimensionality.
- [ ] Apply PCA.
- [ ] Understand t-SNE and UMAP.
- [ ] Detect anomalies using statistical approaches.
- [ ] Apply Isolation Forest.
- [ ] Understand DBSCAN.
- [ ] Compare clustering algorithms.
- [ ] Complete the customer segmentation project.
`,
  code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.datasets import make_blobs
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans, DBSCAN
from sklearn.decomposition import PCA
from sklearn.ensemble import IsolationForest
from sklearn.metrics import silhouette_score

# Generate reproducible synthetic customer observations
X, original_groups = make_blobs(
    n_samples=500,
    centers=4,
    n_features=4,
    cluster_std=1.5,
    random_state=42
)

# Add a few unusual observations for anomaly exploration
rng = np.random.default_rng(42)
anomalies = rng.uniform(-15, 15, size=(10, 4))
X = np.vstack([X, anomalies])

# Scale features before distance-based clustering
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Compare K-Means solutions
inertias = []
silhouette_scores = []

for k in range(2, 8):
    model = KMeans(
        n_clusters=k,
        n_init=10,
        random_state=42
    )
    labels = model.fit_predict(X_scaled)

    inertias.append(model.inertia_)
    silhouette_scores.append(
        silhouette_score(X_scaled, labels)
    )

comparison = pd.DataFrame({
    "K": range(2, 8),
    "Inertia": inertias,
    "Silhouette": silhouette_scores
})

print("K-Means comparison:")
print(comparison.round(3).to_string(index=False))

# Fit a selected K-Means model
kmeans = KMeans(
    n_clusters=4,
    n_init=10,
    random_state=42
)

kmeans_labels = kmeans.fit_predict(X_scaled)

print("\\nCluster sizes:")
print(pd.Series(kmeans_labels).value_counts().sort_index())

# Reduce data to two dimensions for visualization
pca = PCA(n_components=2)
X_pca = pca.fit_transform(X_scaled)

print("\\nPCA explained variance ratio:")
print(np.round(pca.explained_variance_ratio_, 3))

plt.figure(figsize=(8, 5))
plt.scatter(
    X_pca[:, 0],
    X_pca[:, 1],
    c=kmeans_labels,
    s=20
)
plt.title("K-Means Clusters Visualized with PCA")
plt.xlabel("Principal Component 1")
plt.ylabel("Principal Component 2")
plt.tight_layout()
plt.show()

# Apply DBSCAN
dbscan = DBSCAN(eps=0.6, min_samples=5)
dbscan_labels = dbscan.fit_predict(X_scaled)

print("\\nDBSCAN labels:")
print(pd.Series(dbscan_labels).value_counts().sort_index())

# Apply Isolation Forest
isolation_forest = IsolationForest(
    contamination=0.02,
    random_state=42
)

anomaly_labels = isolation_forest.fit_predict(X_scaled)

print("\\nIsolation Forest results:")
print(pd.Series(anomaly_labels).value_counts())

print("\\nPotential anomalies:",
      int((anomaly_labels == -1).sum()))

print("\\nRemember:")
print("- Cluster numbers are arbitrary identifiers.")
print("- PCA is used here for visualization.")
print("- DBSCAN results depend on eps and min_samples.")
print("- Isolation Forest flags unusual observations, not confirmed fraud.")
`,
  language: "python",
  output: `The program produces:

1. K-Means comparison for K values from 2 to 7.
2. Inertia for each K.
3. Silhouette score for each K.
4. Cluster sizes for the selected K-Means model.
5. PCA explained variance ratios.
6. A two-dimensional PCA cluster visualization.
7. DBSCAN cluster labels and counts.
8. Isolation Forest inlier and anomaly counts.

Expected input:
- 500 generated observations.
- 10 additional unusual observations.
- 4 numerical features.

Important:
- Exact cluster labels and scores depend on the generated data and library versions.
- Cluster labels are arbitrary and do not represent business categories.
- The anomaly examples are generated for learning and are not real fraud observations.
- PCA is a visualization aid, not proof of cluster quality.
- DBSCAN may classify some observations as noise.
- Isolation Forest's contamination setting is an assumption, not a verified anomaly rate.`,
  tip: "Do not assume every clustering algorithm will discover the same groups. Scale features, compare more than one method, inspect cluster profiles, and use domain knowledge to determine whether the results are useful."
},

 
{
  title: "Module 10: Neural Networks and Deep Learning",
  content: `
# Module 10: Neural Networks and Deep Learning

## Learning objectives

By the end of this module, you should be able to:
- Explain neural networks and deep learning.
- Understand artificial neurons and perceptrons.
- Identify layers, weights, biases, and activation functions.
- Explain forward propagation and backpropagation.
- Understand loss functions and gradient-based optimization.
- Compare SGD, Momentum, RMSprop, and Adam.
- Understand overfitting and regularization in neural networks.
- Build neural networks using TensorFlow and Keras.
- Understand CNNs, RNNs, LSTMs, and Transformers.
- Explain transfer learning and fine-tuning.
- Evaluate and deploy a basic deep learning model.

## 10.1 Introduction to neural networks

An artificial neural network (ANN) is a machine learning model inspired by simplified ideas about biological nervous systems.

It consists of connected computational units called neurons.

Neural networks learn patterns by adjusting numerical parameters called weights and biases.

They are used in:
- Image recognition.
- Speech recognition.
- Natural language processing.
- Recommendation systems.
- Medical image analysis.
- Forecasting.
- Autonomous systems.
- Generative AI.

Deep learning uses neural networks with multiple processing layers to learn increasingly complex representations.

## 10.2 Traditional machine learning versus deep learning

Traditional machine learning often depends on manually designed or selected features.

Deep learning can learn useful feature representations directly from sufficiently representative data.

| Traditional ML | Deep Learning |
|---|---|
| Often needs manual feature engineering | Can learn representations automatically |
| Can work well with smaller datasets | Often benefits from large datasets |
| Frequently uses CPU efficiently | Often benefits from GPU acceleration |
| Many models are easier to interpret | Many architectures are harder to interpret |
| Includes trees, linear models, and SVM | Uses multilayer neural networks |

Deep learning is not automatically better. Data availability, computing resources, latency, interpretability, and business requirements determine the appropriate approach.

## 10.3 Structure of an artificial neural network

A basic feedforward neural network contains:

1. Input layer.
2. One or more hidden layers.
3. Output layer.

### Input layer

Receives the input features.

For example, a house-price model might receive:
- Area.
- Number of bedrooms.
- Property age.
- Location-related numerical features.

### Hidden layers

Transform information using learned weights, biases, and activation functions.

### Output layer

Produces the model output.

Examples:
- One neuron for regression.
- One sigmoid output for binary classification.
- Multiple outputs for multiclass classification.

## 10.4 Artificial neuron

An artificial neuron receives numerical inputs and calculates a weighted sum.

z = w1x1 + w2x2 + ... + wnxn + b

Where:
- x represents input features.
- w represents learned weights.
- b represents the bias.
- z represents the weighted sum.

An activation function transforms z into the neuron's output.

The weights determine how strongly inputs influence the calculation. Bias allows the activation threshold or output to shift.

## 10.5 The perceptron

The perceptron is a foundational model for binary classification.

It:
1. Receives input features.
2. Calculates a weighted sum.
3. Applies a threshold-based activation.
4. Produces a class prediction.

The perceptron learning rule adjusts weights when predictions are incorrect.

A single-layer perceptron can solve linearly separable classification problems.

It cannot represent every nonlinear relationship, which motivates multilayer networks and nonlinear activation functions.

## 10.6 Weights and biases

Weights represent learned connections between neurons.

Biases provide additional trainable parameters that shift neuron outputs.

During training:
- Predictions are calculated.
- A loss function measures prediction error.
- Gradients estimate how parameters influence the loss.
- An optimizer updates weights and biases.

A network learns by repeatedly adjusting these parameters using training examples.

## 10.7 Activation functions

Activation functions introduce nonlinear behavior into neural networks.

Without suitable nonlinear activation functions, stacking ordinary linear transformations would still produce an overall linear transformation.

Common activation functions:

### Sigmoid

σ(x) = 1 / (1 + e^(-x))

Output range: 0 to 1.

Common use:
- Binary classification output.

Limitation:
- Can produce very small gradients for strongly positive or negative inputs.

### Tanh

Tanh maps values approximately between -1 and +1.

It is zero-centered but can also suffer from vanishing gradients.

### ReLU

ReLU(x) = max(0, x)

Common use:
- Hidden layers in many feedforward networks and CNNs.

Advantages:
- Simple computation.
- Helps reduce some gradient saturation issues.

Limitation:
- Neurons can become inactive for negative inputs.

### Leaky ReLU

Leaky ReLU allows a small negative output for negative inputs.

It can reduce the problem of permanently inactive ReLU units.

### Softmax

Softmax converts a vector of scores into normalized values that sum to one.

It is commonly used for multiclass classification outputs.

The resulting values are model outputs; their interpretation as reliable probabilities depends on calibration and other assumptions.

## 10.8 Forward propagation

Forward propagation passes input data through the network to generate predictions.

Typical process:
1. Provide input features.
2. Calculate weighted sums in the first layer.
3. Apply activation functions.
4. Pass outputs to the next layer.
5. Repeat for hidden layers.
6. Generate the final output.

The output is compared with the target using an appropriate loss function.

## 10.9 Loss functions

A loss function measures the difference between model predictions and target values.

### Mean Squared Error

MSE = (1/n) × Σ(y − y_predicted)²

Often used for regression.

### Mean Absolute Error

MAE = (1/n) × Σ|y − y_predicted|

Less sensitive to large individual errors than MSE.

### Binary cross-entropy

Commonly used for binary classification.

It penalizes incorrect probability predictions, especially confident incorrect predictions.

### Categorical cross-entropy

Commonly used for multiclass classification with one-hot encoded targets.

### Sparse categorical cross-entropy

Commonly used for multiclass classification when target labels are integer class identifiers.

Select the loss function according to the task and output-layer design.

## 10.10 Backpropagation

Backpropagation calculates gradients of the loss with respect to network parameters using the chain rule of calculus.

It determines how much each weight and bias contributes to the prediction error.

Basic workflow:
1. Perform forward propagation.
2. Calculate the loss.
3. Calculate gradients from the output layer backward.
4. Propagate gradient information through earlier layers.
5. Pass gradients to an optimizer.
6. Update trainable parameters.

Backpropagation calculates gradients. The optimizer uses those gradients to update parameters.

## 10.11 Gradient descent

Gradient descent is an optimization approach that updates model parameters to reduce the training objective.

A basic update rule:

New weight = Old weight − Learning rate × Gradient.

The learning rate controls the size of parameter updates.

### Learning-rate problems

- Too high: training may become unstable or diverge.
- Too low: training may be very slow.
- Suitable value: training can converge more effectively.

Learning-rate schedules and adaptive optimizers can improve training behavior.

## 10.12 Optimization algorithms

### Batch Gradient Descent

Calculates gradients using the full training dataset for each update.

### Stochastic Gradient Descent (SGD)

Uses one training example per update.

### Mini-batch Gradient Descent

Uses a small batch of training examples per update.

This is widely used in deep learning.

### Momentum

Uses a moving accumulation of past gradients to improve optimization progress.

### RMSprop

Adapts learning rates using a moving average of squared gradients.

### Adam

Combines momentum-like estimates with adaptive scaling of gradients.

Adam is a common starting optimizer, but it is not universally best for every task.

## 10.13 Epochs, batches, and iterations

An epoch is one complete pass through the training dataset.

A batch is a subset of observations processed together.

An iteration is one optimizer update.

For example, with 1,000 training observations and a batch size of 100:
- 1 epoch contains 10 batches.
- 1 epoch generally produces 10 optimizer updates.

Increasing batch size can change memory use, training speed, and optimization behavior.

## 10.14 Building a neural network with TensorFlow and Keras

TensorFlow is a machine learning framework.

Keras provides a high-level interface for building and training neural networks.

Common components:
- Sequential: creates a straightforward stack of layers.
- Dense: fully connected layer.
- Dropout: randomly disables a fraction of activations during training.
- Flatten: converts multidimensional input into a vector.
- Conv2D: two-dimensional convolution.
- MaxPooling2D: reduces spatial dimensions.
- Embedding: converts discrete identifiers into learned vectors.
- LSTM: recurrent layer with gated memory.

Keras simplifies model construction, training, and evaluation.

## 10.15 Training and validation

A deep learning workflow typically uses:
- Training data to update parameters.
- Validation data to monitor performance and tune choices.
- Test data for final evaluation.

Monitor:
- Training loss.
- Validation loss.
- Training metrics.
- Validation metrics.

If training performance improves while validation performance worsens, overfitting may be occurring.

Do not use test data repeatedly to tune the model.

## 10.16 Overfitting in deep learning

Overfitting occurs when a network learns training-specific patterns that do not generalize.

Common signs:
- Very low training loss.
- Higher validation loss.
- A widening gap between training and validation performance.

Possible solutions:
- More representative training data.
- Data augmentation.
- Dropout.
- Weight regularization.
- Early stopping.
- Smaller network architecture.
- Better validation strategy.

## 10.17 Regularization techniques

### L1 regularization

Adds a penalty based on the absolute values of weights.

It can encourage sparse parameter values.

### L2 regularization

Adds a penalty based on squared weight values.

It discourages excessively large weights.

### Dropout

Randomly disables selected activations during training.

This encourages the network not to rely excessively on particular units.

Dropout is normally inactive during standard inference.

### Early stopping

Stops training when a monitored validation metric stops improving according to a defined patience rule.

It can help reduce overfitting and unnecessary training.

## 10.18 Batch normalization

Batch Normalization normalizes intermediate activations using statistics computed during training.

It can improve optimization behavior and training stability in many architectures.

During training, batch statistics are used and moving estimates are maintained.

During inference, stored moving statistics are generally used.

Batch normalization is not a replacement for good data preprocessing or validation.

## 10.19 Convolutional Neural Networks (CNNs)

CNNs are neural networks designed to process grid-like data, especially images.

Common applications:
- Image classification.
- Object detection.
- Medical image analysis.
- Image segmentation.
- Visual inspection.

CNNs learn spatial patterns using convolution operations.

### Convolution layer

Applies learnable filters to input data to create feature maps.

Early layers may learn simple visual patterns. Deeper layers may learn more complex patterns.

### Pooling layer

Reduces spatial dimensions.

Max pooling selects the maximum value within a region.

### Fully connected layer

Combines learned features for final prediction.

## 10.20 CNN architecture

A simple image classification CNN may contain:

1. Input image.
2. Convolution layer.
3. Activation function.
4. Pooling layer.
5. Additional convolution blocks.
6. Flatten or global pooling.
7. Dense layer.
8. Output layer.

Important considerations:
- Image resolution.
- Number of channels.
- Filter size.
- Number of filters.
- Stride.
- Padding.
- Pooling strategy.

CNN design depends on image complexity, dataset size, and computational constraints.

## 10.21 Data augmentation

Data augmentation creates modified training examples from existing observations.

Image augmentation examples:
- Horizontal flips where semantically valid.
- Small rotations.
- Cropping.
- Resizing.
- Brightness changes.
- Limited translations.

Benefits:
- Improves data diversity.
- Can reduce overfitting.
- Helps models learn more robust features.

Augmentation must preserve the correct label.

Do not apply transformations that change the meaning of the example. Apply augmentation only to training data, not validation or test data.

## 10.22 Recurrent Neural Networks (RNNs)

RNNs are designed to process sequential information.

They maintain a hidden state that carries information from earlier time steps.

Applications:
- Time series.
- Sequence classification.
- Language modeling.
- Speech-related tasks.

An RNN processes a sequence step by step and updates its hidden state.

Basic RNNs can struggle to learn long-range dependencies because gradients may vanish or explode across many time steps.

## 10.23 LSTM networks

Long Short-Term Memory (LSTM) networks are a type of recurrent neural network designed to manage information over longer sequences.

LSTMs use gates to control information flow.

Major components:
- Forget gate.
- Input gate.
- Candidate cell state.
- Output gate.
- Cell state.
- Hidden state.

Applications:
- Sequence prediction.
- Time-series modeling.
- Text processing.
- Speech-related tasks.

LSTMs can learn useful sequential patterns, but they are not automatically superior to simpler models or modern Transformer architectures.

## 10.24 GRU networks

Gated Recurrent Units (GRUs) are another gated recurrent architecture.

They use:
- Update gate.
- Reset gate.

GRUs have a simpler structure than standard LSTMs and may require fewer parameters.

The choice between GRU and LSTM depends on the dataset, task, and experimental results.

## 10.25 Transformers

Transformers are neural network architectures based primarily on attention mechanisms.

They are widely used in modern language models and other sequence-processing applications.

Important components:
- Tokenization.
- Embeddings.
- Positional information.
- Self-attention.
- Multi-head attention.
- Feedforward layers.
- Residual connections.
- Layer normalization.

Transformers allow information from different positions in a sequence to interact through attention.

They support parallel processing of sequence positions during important parts of training, unlike conventional step-by-step recurrent processing.

## 10.26 Attention mechanism

Attention helps a model assign different importance to elements in an input sequence.

Scaled dot-product attention is commonly expressed as:

Attention(Q, K, V) = softmax(QKᵀ / √d_k)V

Where:
- Q: queries.
- K: keys.
- V: values.
- d_k: key-vector dimension.

Self-attention compares elements within the same sequence.

Multi-head attention uses multiple attention projections to learn different relationships.

## 10.27 Large Language Models

Large Language Models (LLMs) are neural networks trained on large collections of text and other data.

Many modern LLMs use Transformer-based architectures.

Common capabilities:
- Text generation.
- Summarization.
- Question answering.
- Translation.
- Code assistance.
- Information extraction.

Important concepts:
- Tokens: units processed by the model.
- Context window: amount of input and conversation context the model can process.
- Pretraining: learning general patterns from large datasets.
- Fine-tuning: adapting a pretrained model to a more specific task or dataset.
- Inference: using a trained model to generate outputs.

LLM output can be inaccurate, biased, or incomplete. Applications need evaluation, safety controls, and appropriate human oversight.

## 10.28 Transfer learning

Transfer learning reuses knowledge from a model trained on another dataset or task.

It is useful when the target dataset is smaller than the dataset used to train a suitable pretrained model.

Typical workflow:
1. Select a pretrained model.
2. Load its learned parameters.
3. Replace or adapt its output layer.
4. Freeze some pretrained layers initially if appropriate.
5. Train the new task-specific layers.
6. Evaluate performance.
7. Fine-tune selected pretrained layers if needed.

Benefits:
- Can reduce training time.
- Can improve performance with limited data.
- Reuses previously learned representations.

Limitations:
- Source and target domains may differ.
- Pretrained models may contain unwanted biases.
- Fine-tuning can require substantial compute resources.

## 10.29 Fine-tuning versus feature extraction

### Feature extraction

Use the pretrained network as a fixed feature extractor.

Earlier layers remain frozen, and a new task-specific head is trained.

### Fine-tuning

Unfreeze some or all pretrained layers and continue training with a suitable learning rate.

Fine-tuning can adapt representations to the target task but may also cause overfitting or damage useful pretrained features if training is poorly controlled.

## 10.30 GPU acceleration and hardware

Deep learning often uses GPUs to accelerate tensor operations.

Common hardware choices:
- CPU.
- NVIDIA GPU with supported CUDA software.
- Cloud GPU environments.
- Managed notebook services.

Important considerations:
- GPU memory.
- Batch size.
- Model size.
- Data loading speed.
- Precision settings.
- Hardware availability and cost.

A GPU does not guarantee faster execution for every small model or workload.

## 10.31 Deep learning evaluation

For classification:
- Accuracy.
- Precision.
- Recall.
- F1-score.
- Confusion matrix.
- ROC-AUC.
- Precision-Recall AUC where appropriate.

For regression:
- MAE.
- MSE.
- RMSE.
- R².

For computer vision:
- Accuracy and class-wise metrics.
- Intersection over Union for segmentation.
- Mean Average Precision for object detection.

For sequence generation:
- Task-specific metrics.
- Human evaluation.
- Factuality and safety evaluation.

Evaluation must reflect the actual use case, not only a single aggregate metric.

## 10.32 Model checkpointing and deployment

A trained neural network can be saved and loaded for later use.

Common deployment steps:
1. Save model parameters and architecture.
2. Record preprocessing requirements.
3. Validate model loading.
4. Build an inference interface.
5. Validate input shapes and types.
6. Monitor latency and resource usage.
7. Track prediction quality and data drift.

A production system must apply the same preprocessing used during training.

## 10.33 Practical project: Customer churn prediction with a neural network

### Scenario

Build a neural network to predict whether a customer is likely to leave a subscription service.

Example input features:
- Customer tenure.
- Monthly charges.
- Total charges.
- Number of support calls.
- Contract type.
- Payment method.

Target:
- Churn = 1.
- No churn = 0.

### Project workflow

1. Load and inspect the customer dataset.
2. Handle missing values.
3. Encode categorical variables.
4. Split training, validation, and test data.
5. Fit preprocessing on training data only.
6. Scale numerical features.
7. Build a feedforward neural network.
8. Select binary cross-entropy loss.
9. Train using Adam.
10. Monitor validation loss.
11. Apply early stopping.
12. Evaluate on the test dataset.
13. Compare results with Logistic Regression.
14. Document limitations and business implications.

### Expected deliverables

- Cleaned dataset.
- Preprocessing pipeline.
- Neural network architecture.
- Training and validation history.
- Loss curve.
- Evaluation metrics.
- Confusion matrix.
- Baseline model comparison.
- Short project report.

## 10.34 Knowledge check

1. What is an artificial neural network?
2. What is deep learning?
3. What are the three main layer types in a basic feedforward network?
4. What are weights and biases?
5. What is a perceptron?
6. Why are activation functions needed?
7. What is the output range of sigmoid?
8. What is ReLU?
9. What is softmax commonly used for?
10. What is forward propagation?
11. What does a loss function measure?
12. What is backpropagation?
13. What is the role of an optimizer?
14. What is a learning rate?
15. What is an epoch?
16. What is a batch?
17. What is the difference between training and validation data?
18. What is dropout?
19. What is early stopping?
20. What is batch normalization?
21. What is a CNN commonly used for?
22. What is the role of a convolution layer?
23. What is data augmentation?
24. What is an RNN?
25. What is the purpose of LSTM gates?
26. What is a GRU?
27. What is a Transformer?
28. What is self-attention?
29. What is transfer learning?
30. What is the difference between feature extraction and fine-tuning?
31. Why is GPU acceleration useful?
32. Why should a production model preserve its training preprocessing?

### Answer key

1. A model made of connected artificial neurons that learn numerical parameters.
2. Machine learning using neural networks with multiple layers.
3. Input, hidden, and output layers.
4. Trainable parameters that control the influence and offset of neuron calculations.
5. A simple threshold-based neural model for classification.
6. They introduce nonlinear transformations.
7. Between 0 and 1.
8. The function max(0, x).
9. Producing normalized scores for multiclass outputs.
10. Passing input through the network to generate predictions.
11. The difference between predictions and target values according to a chosen objective.
12. Calculating gradients of the loss with respect to network parameters.
13. Updating parameters using gradients.
14. The size of parameter updates during optimization.
15. One complete pass through the training dataset.
16. A subset of training observations processed together.
17. Training data updates parameters; validation data monitors generalization and supports model selection.
18. A regularization method that randomly disables selected activations during training.
19. Stopping training when a monitored validation metric stops improving.
20. A layer that normalizes intermediate activations using training statistics.
21. Image and spatial-pattern processing.
22. Applying learnable filters to produce feature maps.
23. Creating modified training examples while preserving their labels.
24. A neural network architecture for sequential data.
25. Controlling the retention, updating, and output of information.
26. A gated recurrent neural network.
27. A neural network architecture built around attention mechanisms.
28. Attention between elements of the same sequence.
29. Reusing a model trained on another dataset or task.
30. Feature extraction freezes the pretrained representation; fine-tuning updates selected pretrained parameters.
31. GPUs can accelerate large tensor computations.
32. To ensure inference inputs are transformed consistently with training data.

### Module completion checklist

- [ ] Explain neural networks and deep learning.
- [ ] Understand neurons, perceptrons, weights, and biases.
- [ ] Understand activation functions.
- [ ] Explain forward propagation and backpropagation.
- [ ] Understand loss functions.
- [ ] Compare optimization algorithms.
- [ ] Understand epochs, batches, and iterations.
- [ ] Build a model with TensorFlow and Keras.
- [ ] Apply regularization and early stopping.
- [ ] Understand CNNs and data augmentation.
- [ ] Understand RNNs, LSTMs, and GRUs.
- [ ] Explain Transformers and attention.
- [ ] Understand LLM fundamentals.
- [ ] Apply transfer learning.
- [ ] Evaluate a deep learning model.
- [ ] Complete the customer churn project.
`,
  code: `# Install if needed:
# pip install tensorflow scikit-learn pandas numpy matplotlib

import numpy as np
import matplotlib.pyplot as plt

from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report
)

import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

# Reproducibility
np.random.seed(42)
tf.random.set_seed(42)

# Generate a synthetic binary classification dataset
X, y = make_classification(
    n_samples=2000,
    n_features=12,
    n_informative=8,
    n_redundant=2,
    n_classes=2,
    weights=[0.65, 0.35],
    class_sep=1.0,
    random_state=42
)

# Separate training data from the final test data
X_train_full, X_test, y_train_full, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# Create a validation set from training data
X_train, X_val, y_train, y_val = train_test_split(
    X_train_full,
    y_train_full,
    test_size=0.20,
    random_state=42,
    stratify=y_train_full
)

# Fit scaling only on training data
scaler = StandardScaler()

X_train = scaler.fit_transform(X_train)
X_val = scaler.transform(X_val)
X_test = scaler.transform(X_test)

# Build a feedforward neural network
model = keras.Sequential([
    layers.Input(shape=(X_train.shape[1],)),
    layers.Dense(64, activation="relu"),
    layers.Dropout(0.25),
    layers.Dense(32, activation="relu"),
    layers.Dropout(0.15),
    layers.Dense(1, activation="sigmoid")
])

# Configure training
model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=0.001),
    loss="binary_crossentropy",
    metrics=["accuracy"]
)

# Stop when validation loss stops improving
early_stopping = keras.callbacks.EarlyStopping(
    monitor="val_loss",
    patience=8,
    restore_best_weights=True
)

# Train the network
history = model.fit(
    X_train,
    y_train,
    validation_data=(X_val, y_val),
    epochs=80,
    batch_size=32,
    callbacks=[early_stopping],
    verbose=1
)

# Evaluate the neural network on untouched test data
probabilities = model.predict(X_test, verbose=0).ravel()
predictions = (probabilities >= 0.5).astype(int)

print("\\nNeural Network Results")
print("Accuracy:", round(accuracy_score(y_test, predictions), 4))
print("Precision:", round(precision_score(y_test, predictions), 4))
print("Recall:", round(recall_score(y_test, predictions), 4))
print("F1:", round(f1_score(y_test, predictions), 4))

print("\\nClassification Report:")
print(classification_report(y_test, predictions))

print("Confusion Matrix:")
print(confusion_matrix(y_test, predictions))

# Compare with a traditional machine learning baseline
baseline = LogisticRegression(max_iter=1000)
baseline.fit(X_train, y_train)

baseline_predictions = baseline.predict(X_test)

print("\\nLogistic Regression Baseline")
print("Accuracy:", round(
    accuracy_score(y_test, baseline_predictions), 4
))
print("F1:", round(
    f1_score(y_test, baseline_predictions), 4
))

# Plot training and validation loss
plt.figure(figsize=(8, 5))
plt.plot(history.history["loss"], label="Training Loss")
plt.plot(history.history["val_loss"], label="Validation Loss")
plt.title("Neural Network Training History")
plt.xlabel("Epoch")
plt.ylabel("Binary Cross-Entropy Loss")
plt.legend()
plt.tight_layout()
plt.show()

print("\\nModel summary:")
model.summary()

print("\\nTraining completed.")
`,
  language: "python",
  output: `The program trains a feedforward neural network for binary classification.

Expected workflow:
1. Generates 2,000 synthetic observations with 12 features.
2. Creates training, validation, and test sets.
3. Standardizes features using training-set statistics.
4. Builds a neural network with two hidden layers.
5. Uses ReLU in hidden layers and sigmoid in the output layer.
6. Trains with Adam and binary cross-entropy.
7. Applies early stopping using validation loss.
8. Evaluates the final model on test data.
9. Compares the result with Logistic Regression.
10. Displays a training and validation loss graph.

Important:
- Exact metrics depend on software versions and training behavior.
- The dataset is synthetic and does not represent real customer churn.
- The test set is kept separate from training and validation.
- The classification threshold of 0.5 is only a demonstration.
- A real churn system needs representative data, calibration, threshold analysis, and business evaluation.
- TensorFlow installation and GPU availability depend on the environment.`,
  tip: "Always establish a traditional ML baseline before choosing deep learning. Keep test data untouched, monitor validation performance, and evaluate the model using metrics that reflect the real business cost of prediction errors."
},

    
{
  title: "Module 11: Model Evaluation, Hyperparameter Optimization, and Explainable AI",
  content: `
# Module 11: Model Evaluation, Hyperparameter Optimization, and Explainable AI

## Learning objectives

By the end of this module, you should be able to:
- Design reliable model evaluation strategies.
- Understand data leakage and validation pitfalls.
- Select appropriate metrics for classification and regression.
- Interpret confusion matrices, ROC curves, and Precision-Recall curves.
- Understand probability calibration and threshold optimization.
- Apply cross-validation correctly.
- Perform hyperparameter optimization.
- Compare Grid Search, Random Search, and Bayesian optimization.
- Understand feature selection and model interpretation.
- Use permutation importance, SHAP, and LIME.
- Evaluate fairness, robustness, and responsible AI risks.
- Create a model evaluation report.

## 11.1 Why model evaluation matters

Model evaluation measures how well a trained model performs on data it has not used for parameter fitting.

A model that performs well on training data may fail on new observations.

Evaluation helps answer:
- Does the model generalize?
- Which errors does it make?
- Are the predictions useful for the intended task?
- Does performance remain stable across data groups?
- Is the model suitable for deployment?

Model evaluation should be designed before training rather than chosen after seeing favorable results.

## 11.2 Generalization

Generalization is the ability of a model to perform well on new data drawn from the intended prediction environment.

Generalization depends on:
- Representative training data.
- Suitable feature engineering.
- Correct validation design.
- Appropriate model complexity.
- Reliable labels.
- Stable relationships between inputs and outcomes.

A high training score alone does not demonstrate generalization.

## 11.3 Training, validation, and test datasets

### Training dataset

Used to fit model parameters.

### Validation dataset

Used to:
- Compare candidate models.
- Tune hyperparameters.
- Select features and thresholds.
- Monitor training behavior.

### Test dataset

Reserved for final evaluation after modeling decisions have been completed.

The test dataset should not repeatedly influence model selection.

A common split is:
- 70% training.
- 15% validation.
- 15% testing.

These percentages are examples, not universal rules.

## 11.4 Data leakage

Data leakage occurs when information unavailable at prediction time influences training or evaluation.

Examples:
- Scaling the entire dataset before splitting.
- Including future information in historical predictions.
- Using a target-derived feature.
- Duplicating observations across training and test sets.
- Selecting features using the final test labels.

Prevention:
1. Split data before fitting preprocessing.
2. Use Scikit-learn Pipelines.
3. Respect time and group boundaries.
4. Check feature availability at prediction time.
5. Keep final test data isolated.

Leakage can produce impressive but misleading evaluation scores.

## 11.5 Choosing a validation strategy

The validation strategy must match the data-generating process.

### Random split

Suitable when observations are approximately independent and identically distributed.

### Stratified split

Preserves class proportions where possible.

Useful for classification with imbalanced classes.

### Group split

Keeps related observations together.

Examples:
- Multiple records belonging to one customer.
- Measurements from one patient.
- Repeated observations from the same device.

### Time-based split

Trains on earlier observations and evaluates on later observations.

Useful for:
- Sales forecasting.
- Demand prediction.
- Financial time series.
- Sensor monitoring.

Never randomly mix future information into a historical prediction experiment.

## 11.6 Classification metrics

### Accuracy

Accuracy = Correct predictions / Total predictions.

Useful when class proportions and error costs make overall correctness meaningful.

### Precision

Precision = TP / (TP + FP).

Measures how many predicted positive cases are actually positive.

### Recall

Recall = TP / (TP + FN).

Measures how many actual positive cases are identified.

### Specificity

Specificity = TN / (TN + FP).

Measures how many actual negative cases are correctly identified.

### F1-score

F1 = 2 × Precision × Recall / (Precision + Recall).

Balances precision and recall using their harmonic mean.

### Balanced accuracy

Balanced accuracy is the average recall across classes.

It can be more informative than ordinary accuracy when classes are imbalanced.

## 11.7 Confusion matrix

A confusion matrix compares actual and predicted class labels.

For binary classification:

- True Positive: correctly predicted positive.
- True Negative: correctly predicted negative.
- False Positive: negative incorrectly predicted as positive.
- False Negative: positive incorrectly predicted as negative.

Example: Fraud detection.

- False Positive: legitimate transaction flagged as suspicious.
- False Negative: fraudulent transaction not identified.

The business cost of these two errors may be very different.

A useful evaluation should examine error types, not only the total score.

## 11.8 Classification threshold selection

Many classifiers produce scores or estimated probabilities.

A threshold converts a score into a class decision.

For example:
- Score above 0.5: predict positive.
- Score below 0.5: predict negative.

The threshold can be changed to reflect the application.

A lower threshold may increase recall but also increase false positives.

A higher threshold may increase precision but miss more positive cases.

Choose the threshold using validation data and a clearly defined business objective.

Do not select a threshold using the final test labels.

## 11.9 ROC curve

The Receiver Operating Characteristic (ROC) curve plots:

- True Positive Rate on the vertical axis.
- False Positive Rate on the horizontal axis.

The curve examines classification behavior across different thresholds.

ROC curves are useful for comparing ranking performance in binary classification.

## 11.10 ROC-AUC

ROC-AUC is the area under the ROC curve.

General interpretation:
- 1.0: perfect ranking on the evaluated observations.
- 0.5: ranking performance comparable to random ordering under standard assumptions.
- Below 0.5: potentially reversed ranking or other problems.

ROC-AUC does not directly measure:
- Probability calibration.
- Business cost.
- Performance at one selected threshold.

A high ROC-AUC does not automatically make a model useful.

## 11.11 Precision-Recall curve

The Precision-Recall curve plots precision against recall across different thresholds.

It is especially useful when the positive class is rare.

Average Precision summarizes the precision-recall relationship using a standard ranking-based calculation.

For highly imbalanced problems, report class prevalence and consider both ROC and Precision-Recall results.

## 11.12 Multiclass evaluation

Multiclass classification predicts one of several categories.

Examples:
- Image category recognition.
- Customer support classification.
- Crop disease identification.

Common evaluation approaches:
- Per-class precision.
- Per-class recall.
- Per-class F1-score.
- Confusion matrix.
- Macro average.
- Micro average.
- Weighted average.

Macro averaging treats classes equally.

Weighted averaging accounts for class support.

Micro averaging aggregates contributions across classes before calculating the metric.

Always examine class-wise results when minority classes matter.

## 11.13 Regression metrics

### Mean Absolute Error (MAE)

Average absolute prediction error.

MAE = mean(|actual − predicted|).

### Mean Squared Error (MSE)

Average squared prediction error.

MSE = mean((actual − predicted)²).

### Root Mean Squared Error (RMSE)

RMSE = √MSE.

RMSE is expressed in the same units as the target and gives larger errors greater influence.

### R-squared

R² compares model error with a baseline based on the target mean.

A higher value can indicate better fit relative to that baseline, but negative values are possible.

R² does not prove that a model is unbiased, causally valid, or suitable for deployment.

## 11.14 Residual analysis

A residual is the difference between actual and predicted values.

Residual = Actual − Predicted.

Residual analysis can reveal:
- Systematic prediction errors.
- Nonlinear patterns.
- Changing error variance.
- Extreme errors.
- Potential missing features.

Useful plots:
- Residuals versus predicted values.
- Residual histogram.
- Actual versus predicted plot.
- Residuals over time.

Random-looking residuals can be encouraging, but the appropriate assumptions depend on the modeling problem.

## 11.15 Cross-validation in depth

K-fold cross-validation divides observations into K folds.

Each fold is used for validation once while the other folds are used for training.

Common variants:
- KFold.
- StratifiedKFold.
- GroupKFold.
- StratifiedGroupKFold.
- TimeSeriesSplit.

Choose the splitter based on independence, grouping, class distribution, and time ordering.

Cross-validation estimates performance variability and helps compare candidate models.

## 11.16 Nested cross-validation

Nested cross-validation uses two levels of validation.

### Inner loop

Selects hyperparameters.

### Outer loop

Estimates generalization performance using data not used in the inner tuning process.

It is useful when a reliable performance estimate is needed after extensive model selection.

Nested cross-validation is more computationally expensive than ordinary cross-validation.

## 11.17 Hyperparameters versus model parameters

Model parameters are learned during training.

Examples:
- Linear regression coefficients.
- Neural network weights.
- Decision tree split values.

Hyperparameters are configuration choices made before or during model selection.

Examples:
- Tree depth.
- Number of estimators.
- Learning rate.
- Regularization strength.
- Number of neighbors.
- Neural network architecture.

Hyperparameter tuning searches for configurations that perform well under a suitable validation strategy.

## 11.18 Grid Search

Grid Search evaluates combinations from a predefined parameter grid.

Advantages:
- Easy to understand.
- Reproducible.
- Thorough within a small search space.

Limitations:
- Can become computationally expensive.
- May evaluate many unpromising combinations.
- Depends on the chosen grid.

Use Grid Search when the number of important hyperparameters and candidate values is manageable.

## 11.19 Randomized Search

Randomized Search samples configurations from specified distributions or candidate lists.

Advantages:
- Can explore broad search spaces efficiently.
- Allows control over the number of trials.
- Often more practical when many parameters are involved.

Limitations:
- Results depend on sampled configurations.
- Good regions can be missed.
- Requires a suitable search space.

Randomized Search is often a practical first step before a more focused search.

## 11.20 Bayesian optimization

Bayesian optimization uses previous evaluation results to guide future hyperparameter trials.

It builds a model of the relationship between hyperparameters and validation performance.

The search strategy balances:
- Exploration of uncertain regions.
- Exploitation of promising regions.

It can be useful when model evaluations are expensive.

Its efficiency depends on the search space, optimization method, and objective.

## 11.21 Successive Halving

Successive Halving allocates a limited resource to many candidates, eliminates weaker candidates, and gives more resources to promising ones.

Resources may include:
- Training samples.
- Number of iterations.
- Estimator count.
- Training time, where supported.

This can reduce tuning cost for compatible estimators.

## 11.22 Feature selection

Feature selection identifies useful input variables.

Benefits:
- Reduces unnecessary complexity.
- Can improve generalization.
- Reduces computation.
- Improves interpretability.
- May reduce data collection cost.

Three major approaches:

### Filter methods

Select features using statistical measures before model fitting.

Examples:
- Correlation.
- Chi-square tests.
- Mutual information.
- Variance threshold.

### Wrapper methods

Evaluate feature subsets using a predictive model.

Examples:
- Recursive Feature Elimination.
- Sequential Feature Selection.

### Embedded methods

Perform selection as part of model fitting.

Examples:
- L1-regularized models.
- Tree-based feature selection.

Perform feature selection within the training or cross-validation process to avoid leakage.

## 11.23 Feature importance

Feature importance estimates how much input variables contribute to model behavior according to a selected method.

Common approaches:
- Tree-based importance.
- Permutation importance.
- Coefficient magnitude.
- SHAP values.

Different methods measure different things.

Importance does not establish causality.

Correlated features can make importance estimates difficult to interpret.

## 11.24 Permutation importance

Permutation importance measures the change in model performance when a feature is randomly shuffled.

Basic process:
1. Evaluate the fitted model.
2. Shuffle one feature.
3. Evaluate performance again.
4. Calculate the performance decrease.
5. Repeat to estimate variability.

A large performance decrease suggests the feature is useful to that fitted model under the chosen evaluation metric and dataset.

Permutation importance can be affected by correlated features.

## 11.25 Model interpretability

Interpretability helps people understand how a model behaves.

Two broad categories:

### Global interpretation

Explains general model behavior across a dataset.

Examples:
- Overall feature importance.
- Partial dependence.
- Global SHAP summaries.

### Local interpretation

Explains an individual prediction.

Examples:
- SHAP explanation for one observation.
- LIME explanation for one prediction.

An explanation is a description of model behavior, not necessarily a causal explanation.

## 11.26 SHAP

SHAP stands for SHapley Additive exPlanations.

It uses ideas from cooperative game theory to attribute prediction differences to input features.

Common outputs:
- SHAP values.
- Summary plots.
- Dependence plots.
- Waterfall plots.
- Local explanations.

SHAP can support both global and local interpretation.

Important limitations:
- Some explanations can be computationally expensive.
- Results depend on background data and assumptions.
- Correlated features can complicate attribution.
- SHAP values do not establish causal effects.

## 11.27 LIME

LIME stands for Local Interpretable Model-agnostic Explanations.

It explains an individual prediction by approximating model behavior near that observation with a simpler interpretable model.

Typical workflow:
1. Select an observation.
2. Generate perturbed samples around it.
3. Obtain predictions from the original model.
4. Weight nearby samples.
5. Fit a simple local explanation model.
6. Inspect important local features.

LIME is useful for local explanation but can be sensitive to perturbation settings and sampling.

## 11.28 Partial Dependence and ICE

### Partial Dependence Plot (PDP)

Shows the average predicted response as one or more features vary.

It can help reveal nonlinear relationships learned by a model.

### Individual Conditional Expectation (ICE)

Shows prediction behavior for individual observations as a feature changes.

PDP can hide variation between individual cases.

Both methods may be misleading when features are strongly correlated or when plotted values are outside realistic data combinations.

## 11.29 Model calibration

Calibration measures whether predicted probabilities agree with observed event frequencies.

For example, among cases assigned a predicted probability near 0.8, approximately 80% should be positive for a well-calibrated model in that evaluated population.

Calibration matters when predictions support:
- Risk estimates.
- Resource allocation.
- Decision thresholds.
- Financial planning.

Methods include:
- Platt scaling.
- Isotonic regression.
- Calibration curves.

Use separate validation data or cross-validation for calibration and avoid fitting calibration using the final test outcomes.

## 11.30 Fairness and bias

Machine learning systems can produce unfair outcomes due to:
- Biased training data.
- Incomplete representation.
- Historical discrimination.
- Proxy variables.
- Incorrect labels.
- Unequal measurement quality.
- Different error rates across groups.

Fairness evaluation should examine:
- Group representation.
- False positive rates.
- False negative rates.
- Selection rates.
- Calibration across relevant groups.
- Potential harms of decisions.

Fairness definitions can conflict. The appropriate evaluation depends on the application, legal requirements, and affected communities.

## 11.31 Responsible AI

Responsible AI involves designing and operating systems with attention to safety, accountability, privacy, transparency, and fairness.

Important practices:
- Document data sources.
- Obtain appropriate permissions.
- Minimize sensitive data.
- Evaluate bias and group performance.
- Explain limitations.
- Provide human review for high-impact decisions.
- Monitor deployed systems.
- Establish incident and appeal processes.

A high-performing model can still be unsuitable if it creates unacceptable harm.

## 11.32 Robustness and stress testing

Robustness describes how reliably a model performs under reasonable changes in input conditions.

Testing approaches:
- Missing-value stress tests.
- Noisy-input tests.
- Distribution shift tests.
- Outlier tests.
- Subgroup evaluation.
- Adversarial tests where relevant.

Stress tests should reflect plausible real-world conditions.

A model should not be assumed robust simply because it performed well on one held-out dataset.

## 11.33 Distribution shift and drift

Distribution shift occurs when the data distribution differs between training and deployment.

Common categories:

### Covariate shift

The input feature distribution changes.

### Label shift

The target class distribution changes.

### Concept drift

The relationship between inputs and target changes.

Monitoring can include:
- Feature distributions.
- Prediction distributions.
- Delayed outcome metrics.
- Error rates.
- Data quality indicators.

A drift alert should trigger investigation rather than automatic retraining without validation.

## 11.34 Model cards and documentation

Model documentation records the intended use and limitations of a model.

Useful sections:
- Model purpose.
- Intended users.
- Training data description.
- Evaluation data.
- Performance metrics.
- Known limitations.
- Fairness analysis.
- Privacy considerations.
- Deployment requirements.
- Monitoring plan.

Clear documentation supports accountability and maintenance.

## 11.35 Practical project: Complete model evaluation and explainability report

### Scenario

A financial service wants to evaluate a model that predicts whether a customer may miss a payment.

Build an evaluation workflow using a synthetic binary classification dataset.

Tasks:
1. Generate a reproducible dataset.
2. Split data into training and test sets.
3. Build a preprocessing and modeling Pipeline.
4. Compare Logistic Regression and Random Forest.
5. Evaluate with stratified cross-validation.
6. Tune Random Forest hyperparameters.
7. Evaluate precision, recall, F1, ROC-AUC, and average precision.
8. Examine a confusion matrix.
9. Calculate permutation importance.
10. Compare probability calibration.
11. Test different decision thresholds.
12. Examine performance across selected customer groups.
13. Document fairness and data limitations.
14. Prepare a model card.

### Expected deliverables

- Dataset description.
- Reproducible preprocessing pipeline.
- Cross-validation results.
- Hyperparameter search results.
- Final test metrics.
- Confusion matrix.
- ROC and Precision-Recall curves.
- Feature importance report.
- Calibration assessment.
- Threshold analysis.
- Model card and limitations report.

## 11.36 Knowledge check

1. What is generalization?
2. What is data leakage?
3. What is the role of validation data?
4. Why should test data remain isolated?
5. When is stratified splitting useful?
6. When is GroupKFold appropriate?
7. Why should time series use chronological validation?
8. What does precision measure?
9. What does recall measure?
10. What is specificity?
11. What does ROC-AUC measure?
12. When is a Precision-Recall curve especially useful?
13. What is the difference between macro and weighted averages?
14. What is a residual?
15. What is nested cross-validation?
16. What is a hyperparameter?
17. How does Grid Search work?
18. How does Randomized Search differ from Grid Search?
19. What is Bayesian optimization?
20. What is feature selection?
21. Name the three main feature selection approaches.
22. How does permutation importance work?
23. What is global interpretability?
24. What is local interpretability?
25. What does SHAP stand for?
26. How does LIME explain an individual prediction?
27. What is a Partial Dependence Plot?
28. What is probability calibration?
29. What is fairness evaluation?
30. What is distribution shift?
31. What is concept drift?
32. What information belongs in a model card?

### Answer key

1. Performance on new observations from the intended prediction environment.
2. Unavailable or inappropriate information influences model training or evaluation.
3. Model selection, hyperparameter tuning, and monitoring.
4. To obtain an unbiased final assessment after model decisions.
5. When class proportions should be preserved across splits.
6. When multiple observations belong to the same group.
7. To prevent future information from influencing historical evaluation.
8. The proportion of predicted positives that are truly positive.
9. The proportion of actual positives correctly identified.
10. The proportion of actual negatives correctly identified.
11. Ranking discrimination across classification thresholds.
12. When positive examples are rare or class imbalance is substantial.
13. Macro averages classes equally; weighted averages account for class support.
14. Actual value minus predicted value.
15. A process with inner tuning folds and outer evaluation folds.
16. A model configuration choice set outside ordinary parameter fitting.
17. Evaluating combinations from a predefined parameter grid.
18. It samples configurations instead of evaluating every specified combination.
19. A sequential search strategy guided by previous evaluation results.
20. Selecting useful input variables.
21. Filter, wrapper, and embedded methods.
22. By measuring performance changes after shuffling a feature.
23. Explanation of general model behavior.
24. Explanation of an individual prediction.
25. SHapley Additive exPlanations.
26. By fitting a simple local approximation around the observation.
27. A plot of average predicted response as selected features vary.
28. Agreement between predicted probabilities and observed frequencies.
29. Examining performance and potential harms across relevant groups.
30. A difference between training and deployment data distributions.
31. A change in the relationship between inputs and target over time.
32. Purpose, data, evaluation, intended use, limitations, fairness, and monitoring information.

### Module completion checklist

- [ ] Understand generalization and data leakage.
- [ ] Design appropriate data splits.
- [ ] Apply cross-validation.
- [ ] Understand nested cross-validation.
- [ ] Evaluate classification and regression models.
- [ ] Analyze ROC and Precision-Recall curves.
- [ ] Select decision thresholds.
- [ ] Understand hyperparameters.
- [ ] Apply Grid Search and Randomized Search.
- [ ] Understand Bayesian optimization.
- [ ] Apply feature selection.
- [ ] Calculate permutation importance.
- [ ] Understand SHAP and LIME.
- [ ] Interpret PDP and ICE plots.
- [ ] Understand probability calibration.
- [ ] Evaluate fairness and robustness.
- [ ] Monitor distribution shift and concept drift.
- [ ] Prepare model documentation.
- [ ] Complete the evaluation and explainability project.
`,
  code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.datasets import make_classification
from sklearn.model_selection import (
    train_test_split,
    StratifiedKFold,
    cross_validate,
    RandomizedSearchCV
)
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    average_precision_score,
    confusion_matrix,
    ConfusionMatrixDisplay,
    RocCurveDisplay,
    PrecisionRecallDisplay
)
from sklearn.inspection import permutation_importance
from sklearn.calibration import (
    CalibrationDisplay,
    CalibratedClassifierCV
)

# Reproducible synthetic dataset
X, y = make_classification(
    n_samples=2500,
    n_features=12,
    n_informative=7,
    n_redundant=2,
    n_classes=2,
    weights=[0.75, 0.25],
    class_sep=0.9,
    random_state=42
)

feature_names = [f"feature_{i}" for i in range(X.shape[1])]
X = pd.DataFrame(X, columns=feature_names)

# Hold out test data before model selection
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42
)

# Build preprocessing and modeling pipelines
logistic_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
    ("model", LogisticRegression(max_iter=1000))
])

forest_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("model", RandomForestClassifier(
        random_state=42,
        n_jobs=-1
    ))
])

# Stratified cross-validation
cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)

scoring = {
    "accuracy": "accuracy",
    "precision": "precision",
    "recall": "recall",
    "f1": "f1",
    "roc_auc": "roc_auc",
    "average_precision": "average_precision"
}

# Compare baseline models
comparison = []

for name, estimator in [
    ("Logistic Regression", logistic_pipeline),
    ("Random Forest", forest_pipeline)
]:
    scores = cross_validate(
        estimator,
        X_train,
        y_train,
        cv=cv,
        scoring=scoring,
        n_jobs=-1
    )

    comparison.append({
        "Model": name,
        "F1": scores["test_f1"].mean(),
        "ROC-AUC": scores["test_roc_auc"].mean(),
        "Average Precision": scores["test_average_precision"].mean()
    })

print("Cross-validation comparison:")
print(pd.DataFrame(comparison).round(3).to_string(index=False))

# Tune Random Forest using randomized search
parameter_distributions = {
    "model__n_estimators": [100, 200, 300, 400],
    "model__max_depth": [None, 5, 10, 15, 20],
    "model__min_samples_split": [2, 5, 10],
    "model__min_samples_leaf": [1, 2, 4],
    "model__max_features": ["sqrt", "log2"]
}

search = RandomizedSearchCV(
    estimator=forest_pipeline,
    param_distributions=parameter_distributions,
    n_iter=12,
    scoring="f1",
    cv=cv,
    random_state=42,
    n_jobs=-1,
    refit=True
)

search.fit(X_train, y_train)

best_model = search.best_estimator_

print("\\nBest parameters:")
print(search.best_params_)

print("Best cross-validation F1:",
      round(search.best_score_, 4))

# Evaluate once on held-out test data
probabilities = best_model.predict_proba(X_test)[:, 1]
predictions = (probabilities >= 0.5).astype(int)

print("\\nFinal test metrics")
print("Accuracy:", round(accuracy_score(y_test, predictions), 4))
print("Precision:", round(precision_score(y_test, predictions), 4))
print("Recall:", round(recall_score(y_test, predictions), 4))
print("F1:", round(f1_score(y_test, predictions), 4))
print("ROC-AUC:", round(roc_auc_score(y_test, probabilities), 4))
print("Average Precision:",
      round(average_precision_score(y_test, probabilities), 4))

# Confusion matrix
ConfusionMatrixDisplay.from_predictions(y_test, predictions)
plt.title("Confusion Matrix")
plt.tight_layout()
plt.show()

# ROC curve
RocCurveDisplay.from_predictions(y_test, probabilities)
plt.title("ROC Curve")
plt.tight_layout()
plt.show()

# Precision-Recall curve
PrecisionRecallDisplay.from_predictions(y_test, probabilities)
plt.title("Precision-Recall Curve")
plt.tight_layout()
plt.show()

# Permutation importance on held-out observations
importance = permutation_importance(
    best_model,
    X_test,
    y_test,
    scoring="f1",
    n_repeats=8,
    random_state=42,
    n_jobs=-1
)

importance_table = pd.DataFrame({
    "Feature": feature_names,
    "Importance": importance.importances_mean,
    "Std": importance.importances_std
}).sort_values("Importance", ascending=False)

print("\\nPermutation importance:")
print(importance_table.round(4).to_string(index=False))

# Inspect performance across different thresholds
threshold_results = []

for threshold in [0.25, 0.35, 0.50, 0.65, 0.75]:
    threshold_predictions = (
        probabilities >= threshold
    ).astype(int)

    threshold_results.append({
        "Threshold": threshold,
        "Precision": precision_score(
            y_test,
            threshold_predictions,
            zero_division=0
        ),
        "Recall": recall_score(
            y_test,
            threshold_predictions,
            zero_division=0
        ),
        "F1": f1_score(
            y_test,
            threshold_predictions,
            zero_division=0
        )
    })

print("\\nThreshold analysis:")
print(pd.DataFrame(threshold_results).round(3).to_string(index=False))

# Demonstrate probability calibration
calibrated_model = CalibratedClassifierCV(
    estimator=best_model,
    method="sigmoid",
    cv=3
)

calibrated_model.fit(X_train, y_train)

calibrated_probabilities = calibrated_model.predict_proba(X_test)[:, 1]

print("\\nCalibration comparison")
print("Original Brier score:",
      round(np.mean((probabilities - y_test) ** 2), 4))
print("Calibrated Brier score:",
      round(np.mean((calibrated_probabilities - y_test) ** 2), 4))

CalibrationDisplay.from_predictions(
    y_test,
    probabilities,
    name="Original"
)

CalibrationDisplay.from_predictions(
    y_test,
    calibrated_probabilities,
    name="Calibrated"
)

plt.title("Probability Calibration")
plt.tight_layout()
plt.show()

print("\\nEvaluation workflow completed.")
print("Keep final test results separate from model selection.")
`,
  language: "python",
  output: `The program produces:

1. Stratified cross-validation results for Logistic Regression and Random Forest.
2. Best Random Forest hyperparameters from randomized search.
3. Final held-out test metrics:
   - Accuracy
   - Precision
   - Recall
   - F1-score
   - ROC-AUC
   - Average Precision
4. Confusion matrix.
5. ROC curve.
6. Precision-Recall curve.
7. Permutation feature importance.
8. Threshold comparison table.
9. Original and calibrated Brier scores.
10. Probability calibration plots.

Important:
- The dataset is synthetic and is not a real credit or financial dataset.
- Exact scores depend on software versions and random sampling.
- Hyperparameter search uses training data only.
- The held-out test set is reserved for final evaluation.
- Calibration results are not guaranteed to improve every model.
- Feature importance is not causal evidence.
- Fairness assessment requires meaningful real-world group data and domain-specific analysis.
- This demonstration does not establish suitability for high-impact financial decisions.`,
  tip: "Never select a model using test-set results. Keep preprocessing and tuning inside the validation workflow, evaluate errors that matter to the business, and document fairness, calibration, and limitations before deployment."
},

    
{
  title: "Module 12: MLOps, Model Deployment, Monitoring, and Capstone Project",
  content: `
# Module 12: MLOps, Model Deployment, Monitoring, and Capstone Project

## Learning objectives

By the end of this module, you should be able to:
- Understand the machine learning lifecycle in production.
- Explain MLOps and its importance.
- Build reproducible ML pipelines.
- Track experiments and manage model versions.
- Save and load trained models safely.
- Build prediction APIs using FastAPI.
- Containerize applications with Docker.
- Understand cloud deployment concepts.
- Implement CI/CD for ML applications.
- Monitor model performance and data drift.
- Plan model retraining and rollback.
- Understand ML security and governance.
- Complete an end-to-end machine learning capstone project.

## 12.1 Introduction to MLOps

MLOps means Machine Learning Operations.

It combines machine learning development, software engineering, automation, and operational practices.

The goal is to make machine learning systems:
- Reproducible.
- Reliable.
- Scalable.
- Maintainable.
- Observable.
- Secure.

A model that works in a notebook is not automatically ready for production.

Production systems also need data validation, deployment, monitoring, versioning, and operational support.

## 12.2 The machine learning lifecycle

A typical lifecycle includes:

1. Define the business problem.
2. Collect and understand data.
3. Validate and prepare data.
4. Engineer and select features.
5. Train candidate models.
6. Evaluate and compare models.
7. Register an approved model.
8. Deploy the model.
9. Monitor data and predictions.
10. Retrain or replace the model when justified.

The lifecycle is iterative.

Production feedback may reveal new requirements or data quality problems.

## 12.3 Development versus production

### Development environment

Used for:
- Data exploration.
- Experimentation.
- Model training.
- Testing.
- Debugging.

### Production environment

Used for:
- Real prediction requests.
- Authentication and authorization.
- Reliable inference.
- Logging.
- Monitoring.
- Availability and scaling.

Development and production should have controlled configuration differences.

Do not place credentials or secrets directly in source code.

## 12.4 Reproducible machine learning

Reproducibility means being able to repeat an experiment under documented conditions.

Important practices:
- Fix random seeds where appropriate.
- Record data versions.
- Track source code changes.
- Record package versions.
- Save preprocessing configurations.
- Record model parameters.
- Track evaluation metrics.
- Document experiment settings.

Reproducibility does not guarantee identical results in every environment, especially when hardware or nondeterministic operations differ.

## 12.5 Experiment tracking

Experiment tracking records what happened during model development.

Useful information:
- Experiment name.
- Dataset version.
- Algorithm.
- Hyperparameters.
- Evaluation metrics.
- Training duration.
- Model artifact location.
- Code version.

Popular tools include:
- MLflow.
- Weights & Biases.
- Neptune.
- TensorBoard.

Experiment tracking helps teams compare experiments and identify the origin of a model.

## 12.6 MLflow fundamentals

MLflow is an open-source platform for managing the machine learning lifecycle.

Common capabilities:
- Experiment tracking.
- Parameter logging.
- Metric logging.
- Artifact storage.
- Model packaging.
- Model registry workflows.

A typical experiment can record:
- Learning rate.
- Maximum tree depth.
- Accuracy.
- F1-score.
- Model artifact.

A tracking server and artifact store may be configured for team environments.

## 12.7 Model versioning

Model versioning records distinct model artifacts and their associated metadata.

A model version should be associated with:
- Training data version.
- Source code commit.
- Dependencies.
- Hyperparameters.
- Evaluation results.
- Creation time.
- Approval status.

Versioning allows teams to compare, promote, and roll back models.

A filename alone is not a complete version management strategy.

## 12.8 Model serialization

Serialization converts a trained model into a stored representation.

Python tools include:
- joblib.
- pickle.
- Framework-specific export formats.

Example using joblib:

import joblib

joblib.dump(model, "model.joblib")

loaded_model = joblib.load("model.joblib")

Important security warning:

Never load pickle or joblib artifacts from untrusted sources. Deserialization may execute unsafe code.

A model artifact should be accompanied by its preprocessing pipeline and compatible dependency information.

## 12.9 Scikit-learn Pipelines in production

A production model should generally include preprocessing and prediction in one consistent workflow.

Example:

from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
    ("model", LogisticRegression(max_iter=1000))
])

pipeline.fit(X_train, y_train)

The same pipeline can be saved and used for inference.

This reduces the risk that production preprocessing differs from training preprocessing.

## 12.10 Batch inference

Batch inference generates predictions for many observations together.

Examples:
- Daily customer risk scoring.
- Weekly demand forecasting.
- Monthly customer segmentation.
- Large-scale document classification.

Advantages:
- Efficient for large datasets.
- Can use scheduled jobs.
- Easier to process large volumes together.

Challenges:
- Data freshness.
- Processing failures.
- Delayed predictions.
- Duplicate records.
- Retry handling.

A batch workflow should record which input data and model version generated each prediction.

## 12.11 Real-time inference

Real-time inference produces predictions when a request arrives.

Examples:
- Fraud screening.
- Recommendation APIs.
- Customer support classification.
- Image recognition services.

Important requirements:
- Low response latency.
- Input validation.
- Availability.
- Authentication.
- Monitoring.
- Error handling.
- Capacity planning.

The right inference architecture depends on business requirements and traffic patterns.

## 12.12 REST API fundamentals

A REST API allows applications to communicate through HTTP.

Common methods:
- GET: retrieve information.
- POST: submit data or create a resource.
- PUT: replace a resource.
- PATCH: partially update a resource.
- DELETE: remove a resource.

An ML prediction API commonly accepts a POST request containing input features and returns a prediction.

API responses should use clear and consistent JSON structures.

## 12.13 FastAPI introduction

FastAPI is a Python framework for building APIs.

Useful features:
- Type-based request validation.
- Automatic API documentation.
- Asynchronous support.
- OpenAPI schema generation.
- Convenient integration with Python ML libraries.

Install:

pip install fastapi uvicorn scikit-learn pandas joblib

## 12.14 Input validation

Prediction APIs must validate incoming data.

Validation should check:
- Required fields.
- Numeric types.
- Allowed categories.
- Missing values.
- Value ranges.
- Unexpected fields where appropriate.

Invalid requests should receive understandable error responses.

Never assume incoming production data will always match training data perfectly.

## 12.15 Docker fundamentals

Docker packages applications and dependencies into containers.

Important concepts:

- Image: packaged application environment.
- Container: running instance of an image.
- Dockerfile: instructions for building an image.
- Registry: location for storing images.
- Volume: persistent or shared storage.
- Port mapping: exposes a container service.

Containers help make development and deployment environments more consistent.

## 12.16 Creating a Dockerfile

A simplified Python API Dockerfile:

FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]

Production Dockerfiles should also consider:
- Non-root execution.
- Dependency pinning.
- Image size.
- Health checks.
- Secret management.
- Security updates.

## 12.17 CI/CD for machine learning

CI/CD means Continuous Integration and Continuous Delivery or Deployment.

### Continuous Integration

Automatically checks code changes.

Typical tasks:
- Install dependencies.
- Run unit tests.
- Run linting.
- Validate data schemas.
- Execute integration tests.

### Continuous Delivery

Prepares validated changes for release.

### Continuous Deployment

Automatically releases approved changes under defined controls.

ML pipelines may also include:
- Model evaluation gates.
- Data validation.
- Bias checks.
- Model artifact registration.
- Deployment approval.

A passing software test does not automatically mean a model is safe to deploy.

## 12.18 Testing machine learning systems

Testing should cover more than prediction accuracy.

### Unit tests

Check individual functions and components.

### Integration tests

Check interactions between data processing, models, and APIs.

### Data validation tests

Check schema, ranges, missing values, and expected categories.

### Model tests

Check expected behavior and acceptable metric thresholds.

### API tests

Check request validation, response format, and error handling.

### Performance tests

Check latency, throughput, and resource use.

### Regression tests

Check whether changes introduce unexpected behavior.

## 12.19 Model deployment strategies

### Batch deployment

Runs predictions on scheduled data.

### Online deployment

Serves requests through an API.

### Shadow deployment

Runs a new model alongside the existing system without using its output for user-facing decisions.

### Canary deployment

Sends a limited portion of traffic to a new model before wider rollout.

### Blue-green deployment

Maintains two environments and switches traffic between them.

Each strategy has different operational costs and risk characteristics.

## 12.20 Cloud deployment

Cloud platforms provide computing, storage, networking, and managed services.

Common platforms:
- Amazon Web Services.
- Microsoft Azure.
- Google Cloud Platform.

Possible deployment components:
- Container hosting.
- Managed databases.
- Object storage.
- Model registries.
- Scheduled jobs.
- Monitoring services.
- Identity and access management.

Cloud architecture should be selected according to latency, cost, security, availability, and maintenance requirements.

## 12.21 Model monitoring

Monitoring observes a model after deployment.

Monitor:
- API availability.
- Response latency.
- Error rates.
- Request volume.
- Input quality.
- Prediction distributions.
- Data drift.
- Model performance when labels become available.
- Resource usage.

Monitoring should have clear alert thresholds and owners.

## 12.22 Data drift

Data drift occurs when incoming feature distributions change over time.

Examples:
- Customer demographics change.
- Sensor measurements shift.
- Seasonal patterns change.
- New product categories appear.

Possible monitoring methods:
- Histograms.
- Summary statistics.
- Population Stability Index.
- Kolmogorov-Smirnov tests.
- Feature range checks.

A drift signal does not automatically mean model performance has deteriorated. Investigate before taking action.

## 12.23 Concept drift

Concept drift occurs when the relationship between inputs and the target changes.

Examples:
- Customer behavior changes after a new policy.
- Fraud patterns evolve.
- Demand relationships change after a market event.

Concept drift can cause a model to become less accurate even when feature distributions look similar.

Monitor actual outcomes when labels become available.

## 12.24 Model retraining

Retraining updates a model using newer data.

Possible triggers:
- Confirmed performance decline.
- Significant concept drift.
- Scheduled review.
- New training data.
- Business requirement changes.

Before deployment, a retrained model should pass:
- Data quality checks.
- Validation.
- Performance comparison.
- Fairness assessment.
- Security review.
- Release approval.

Retraining should not automatically promote a model without evaluation.

## 12.25 Model rollback

Rollback restores a previously approved model version.

A rollback plan should define:
- Which previous version is available.
- Who can authorize rollback.
- How traffic is switched.
- How artifacts and configurations are restored.
- How incidents are documented.

A safe deployment process includes both release and recovery plans.

## 12.26 ML system security

Security requirements include:
- Authentication.
- Authorization.
- Encryption in transit.
- Secure storage.
- Secret management.
- Dependency scanning.
- Input validation.
- Access logging.
- Rate limiting.
- Model artifact integrity.

Protect training data, customer information, credentials, and model artifacts.

Do not expose internal error details or sensitive information through public APIs.

## 12.27 Privacy and governance

ML systems may process personal or sensitive information.

Good practices:
- Collect only necessary data.
- Define retention periods.
- Control access.
- Document data provenance.
- Follow applicable privacy laws.
- Apply appropriate anonymization or pseudonymization.
- Review third-party data usage.
- Document decision-making responsibilities.

Privacy and governance requirements depend on jurisdiction and application.

## 12.28 Cost and performance optimization

Production ML systems should balance quality, speed, and cost.

Potential improvements:
- Smaller models.
- Efficient preprocessing.
- Batch prediction.
- Caching where appropriate.
- Quantization for supported models.
- Hardware acceleration.
- Autoscaling.
- Request batching.
- Resource monitoring.

Optimization should be measured using representative workloads.

## 12.29 ML system architecture

A typical production architecture contains:

1. Data source.
2. Data ingestion.
3. Data validation.
4. Feature engineering.
5. Model training pipeline.
6. Model evaluation.
7. Model registry.
8. Deployment service.
9. Prediction interface.
10. Monitoring and logging.
11. Retraining workflow.

The architecture should identify data ownership, model ownership, and operational responsibilities.

## 12.30 Capstone project: Production-ready customer churn prediction

### Business scenario

A subscription company wants to identify customers who may cancel their service.

Build an end-to-end ML application that can:
- Train a churn prediction model.
- Evaluate model quality.
- Save the complete pipeline.
- Expose predictions through an API.
- Validate requests.
- Record model and application versions.
- Monitor operational health.

### Project phases

#### Phase 1: Problem definition

Define:
- Business objective.
- Target variable.
- Prediction time.
- Intended users.
- Business costs of false positives and false negatives.

#### Phase 2: Data preparation

Tasks:
- Load a customer dataset.
- Inspect schema.
- Handle missing values.
- Validate categorical values.
- Check duplicates.
- Split data without leakage.

#### Phase 3: Model development

Train:
- Logistic Regression.
- Decision Tree.
- Random Forest.

Compare:
- Precision.
- Recall.
- F1-score.
- ROC-AUC.
- Average Precision.

Select a model using a documented validation strategy.

#### Phase 4: Model packaging

Save:
- Preprocessing pipeline.
- Trained estimator.
- Feature schema.
- Evaluation metrics.
- Dependency versions.

#### Phase 5: API development

Create endpoints:
- GET /health
- GET /model-info
- POST /predict

The prediction endpoint should validate incoming features and return a structured prediction response.

#### Phase 6: Testing

Test:
- Valid requests.
- Missing fields.
- Invalid categories.
- Incorrect numeric values.
- Model loading failures.
- API response format.

#### Phase 7: Deployment

Package the application with Docker.

Document environment variables, ports, health checks, and deployment steps.

#### Phase 8: Monitoring

Monitor:
- Request count.
- Latency.
- API errors.
- Input data quality.
- Prediction distribution.
- Model performance when true outcomes become available.

#### Phase 9: Documentation

Prepare:
- README.
- Architecture diagram.
- API documentation.
- Model card.
- Evaluation report.
- Deployment guide.
- Monitoring and rollback plan.

### Final project deliverables

- Complete source code.
- Data preparation pipeline.
- Trained model artifact.
- Model evaluation report.
- Prediction API.
- API tests.
- Dockerfile.
- Requirements file.
- Deployment documentation.
- Model card.
- Monitoring plan.
- Demonstration screenshots.

## 12.31 Final Machine Learning Engineer portfolio

A strong portfolio should demonstrate practical engineering, not just course completion.

Recommended portfolio projects:

1. Customer churn prediction.
2. House price prediction.
3. Crop yield prediction.
4. Fraud detection.
5. Product recommendation system.
6. Customer segmentation.
7. Image classification.
8. Time series demand forecasting.
9. Text classification.
10. Production ML API.

Each project should include:
- Problem statement.
- Dataset source.
- Data preparation.
- Modeling approach.
- Evaluation metrics.
- Limitations.
- Reproducible code.
- README documentation.
- Demo or deployment link where available.

## 12.32 Interview preparation

### Technical questions

1. What is MLOps?
2. What is the difference between batch and real-time inference?
3. Why should preprocessing be saved with the model?
4. What is model serialization?
5. Why is loading an untrusted pickle artifact dangerous?
6. What is experiment tracking?
7. What is model versioning?
8. What is a model registry?
9. What is the purpose of Docker?
10. What is a REST API?
11. What is FastAPI?
12. What is CI/CD?
13. What is a canary deployment?
14. What is shadow deployment?
15. What is blue-green deployment?
16. What is data drift?
17. What is concept drift?
18. When should a model be retrained?
19. What is model rollback?
20. What should be monitored after deployment?
21. How can an ML API be secured?
22. What is a model card?
23. How can inference costs be reduced?
24. What is the difference between development and production environments?

### Short answer guide

1. Operational practices for developing, deploying, and maintaining ML systems.
2. Batch handles groups of records; real-time inference handles individual requests as they arrive.
3. To keep training and inference transformations consistent.
4. Saving a trained model in a reusable format.
5. Deserialization can execute unsafe code.
6. Recording experiment parameters, metrics, and artifacts.
7. Tracking distinct model artifacts and their metadata.
8. A system for managing and promoting model versions.
9. Packaging an application and dependencies in containers.
10. An HTTP interface for communication between applications.
11. A Python framework for building APIs.
12. Automated integration, testing, and release workflows.
13. Gradually routing limited traffic to a new version.
14. Running a new model alongside the existing model without using its output for decisions.
15. Switching traffic between two deployment environments.
16. A change in incoming feature distributions.
17. A change in the relationship between features and the target.
18. After justified evidence of performance decline, drift, or a planned review.
19. Returning to a previously approved model version.
20. Availability, latency, errors, input quality, drift, and model performance.
21. Authentication, authorization, validation, encryption, and secure secrets.
22. Documentation describing a model's purpose, evaluation, limitations, and intended use.
23. Smaller models, batching, caching, efficient infrastructure, and measured optimization.
24. Development supports experimentation; production serves real users with operational controls.

## 12.33 Final course completion checklist

- [ ] Understand the machine learning lifecycle.
- [ ] Explain MLOps.
- [ ] Create reproducible experiments.
- [ ] Track parameters and metrics.
- [ ] Manage model versions.
- [ ] Save and load model pipelines.
- [ ] Build batch prediction workflows.
- [ ] Build prediction APIs.
- [ ] Validate API input.
- [ ] Understand Docker.
- [ ] Understand CI/CD.
- [ ] Test ML applications.
- [ ] Understand cloud deployment.
- [ ] Monitor production models.
- [ ] Detect data drift and concept drift.
- [ ] Plan model retraining.
- [ ] Plan model rollback.
- [ ] Apply ML security practices.
- [ ] Understand privacy and governance.
- [ ] Optimize inference cost.
- [ ] Complete the customer churn capstone.
- [ ] Prepare a professional ML portfolio.

## Congratulations!

You have completed the Machine Learning Engineer curriculum.

You have explored the journey from programming and data analysis through statistics, supervised learning, advanced algorithms, evaluation, explainability, deployment, and MLOps.

The next step is to build real projects, document your decisions, deploy working applications, and continuously improve your engineering skills.

Remember: a machine learning engineer does not simply train a model. They build reliable systems that turn data into useful, responsible, and maintainable decisions.
`,
  code: `from pathlib import Path
import json
import joblib
import numpy as np
import pandas as pd

from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score
)

# Create a reproducible demonstration dataset
X, y = make_classification(
    n_samples=2000,
    n_features=10,
    n_informative=6,
    n_redundant=2,
    weights=[0.75, 0.25],
    random_state=42
)

feature_names = [f"feature_{i}" for i in range(X.shape[1])]
X = pd.DataFrame(X, columns=feature_names)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42
)

# Build a complete preprocessing and modeling pipeline
model = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
    ("classifier", LogisticRegression(max_iter=1000))
])

# Train the model
model.fit(X_train, y_train)

# Evaluate on held-out data
predictions = model.predict(X_test)
probabilities = model.predict_proba(X_test)[:, 1]

metrics = {
    "accuracy": accuracy_score(y_test, predictions),
    "precision": precision_score(y_test, predictions),
    "recall": recall_score(y_test, predictions),
    "f1": f1_score(y_test, predictions),
    "roc_auc": roc_auc_score(y_test, probabilities)
}

print("Evaluation results:")
for name, value in metrics.items():
    print(f"{name}: {value:.4f}")

# Create artifacts directory
artifact_dir = Path("artifacts")
artifact_dir.mkdir(exist_ok=True)

# Save the complete pipeline
model_path = artifact_dir / "churn_pipeline.joblib"
joblib.dump(model, model_path)

# Save evaluation metadata
metadata = {
    "model_name": "Customer Churn Demonstration",
    "model_version": "1.0.0",
    "features": feature_names,
    "target": "churn",
    "metrics": {
        key: float(value)
        for key, value in metrics.items()
    }
}

metadata_path = artifact_dir / "model_info.json"

with open(metadata_path, "w", encoding="utf-8") as file:
    json.dump(metadata, file, indent=4)

# Load the model artifact
loaded_model = joblib.load(model_path)

# Predict using a sample observation
sample = X_test.iloc[[0]]
sample_probability = loaded_model.predict_proba(sample)[0, 1]
sample_prediction = int(sample_probability >= 0.5)

print("\\nSample prediction:")
print("Predicted class:", sample_prediction)
print("Estimated probability:", round(sample_probability, 4))

# Verify saved metadata
with open(metadata_path, "r", encoding="utf-8") as file:
    loaded_metadata = json.load(file)

print("\\nModel information:")
print(json.dumps(loaded_metadata, indent=2))

print("\\nArtifacts saved:")
print(model_path)
print(metadata_path)

print("\\nMLOps demonstration completed.")
`,
  language: "python",
  output: `The demonstration:

1. Generates a reproducible binary classification dataset.
2. Splits observations into training and test sets.
3. Builds a complete preprocessing and prediction Pipeline.
4. Trains Logistic Regression.
5. Calculates accuracy, precision, recall, F1, and ROC-AUC.
6. Saves the complete pipeline to artifacts/churn_pipeline.joblib.
7. Saves model metadata and evaluation results to artifacts/model_info.json.
8. Loads the saved model.
9. Generates a prediction for a sample observation.
10. Prints the saved artifact locations.

Important:
- The dataset is synthetic and does not represent real customers.
- The saved joblib artifact must only be loaded from a trusted source.
- Production systems need authentication, authorization, monitoring, testing, and secure artifact storage.
- A successful local demonstration is not equivalent to a production deployment.`,
  tip: "Treat deployment as part of the ML lifecycle. Version your data, code, dependencies, and models; monitor the deployed system; and always have a tested rollback strategy."
}

  ],
  exercises: [
    {
      question: "Explain the difference between Artificial Intelligence, Machine Learning and Deep Learning.",
      hint: "Describe how each concept relates to the others and give one real-world example.",
    },
    {
      question: "Use Excel to clean a dataset and create a Pivot Table dashboard.",
      hint: "Try sorting, filtering, IF, XLOOKUP, conditional formatting and Pivot Charts.",
    },
    {
      question: "Write a Python function that calculates the average of a list of numbers.",
      hint: "Use a function, sum() and len().",
    },
    {
      question: "Load a CSV file with Pandas and identify missing values.",
      hint: "Try read_csv(), isnull() and isnull().sum().",
    },
    {
      question: "Explain the Central Limit Theorem and perform a hypothesis test.",
      hint: "Review sampling distributions, confidence intervals and scipy.stats.",
    },
    {
      question: "Train a regression model and evaluate its predictions.",
      hint: "Use train_test_split(), LinearRegression() and mean_absolute_error().",
    },
    {
      question: "Compare Decision Tree, Random Forest and KNN algorithms.",
      hint: "Consider interpretability, training cost, data scaling and generalization.",
    },
    {
      question: "Cluster a dataset using K-Means and determine a suitable number of clusters.",
      hint: "Use feature scaling and the elbow method.",
    },
    {
      question: "Build a simple neural network using TensorFlow and Keras.",
      hint: "Start with Dense layers, an activation function, a loss function and Adam.",
    },
    {
      question: "Design a production ML workflow that includes deployment and monitoring.",
      hint: "Include data validation, model versioning, APIs, monitoring and retraining.",
    },
  ],
};

export default machineLearningContent;
