// scripts/arena-server.ts
var import_node_http = require("node:http");
var import_node_fs = require("node:fs");
var import_node_path = require("node:path");

// services/auction-manager/src/season2027.ts
var franchises = {
  CSK: {
    purse: 3405,
    name: "Chennai Super Kings",
    squad: [
      "Akeal Hosein*",
      "Anshul Kamboj",
      "Ayush Mhatre",
      "Dewald Brevis*",
      "Gurjapneet Singh",
      "Jack Edwards*",
      "Jamie Overton*",
      "Kartik Sharma",
      "Mukesh Choudhary",
      "Noor Ahmad*",
      "Rahul Chahar",
      "Ramakrishna Ghosh",
      "Ruturaj Gaikwad",
      "Sanju Samson",
      "Sarfaraz Khan",
      "Shivam Dube",
      "Shreyas Gopal",
      "Urvil Patel"
    ]
  },
  DC: {
    purse: 3950,
    name: "Delhi Capitals",
    squad: [
      "Ashutosh Sharma",
      "Auqib Dar",
      "Axar Patel",
      "David Miller*",
      "KL Rahul",
      "Kyle Jamieson*",
      "Lungisani Ngidi*",
      "Madhav Tiwari",
      "Mukesh Kumar",
      "Prithvi Shaw",
      "Rishabh Pant",
      "Sameer Rizvi",
      "Tripurana Vijay",
      "Tristan Stubbs*",
      "Vipraj Nigam",
      "Zeeshan Ansari"
    ]
  },
  GT: {
    purse: 905,
    name: "Gujarat Titans",
    squad: [
      "Anuj Rawat",
      "Ashok Sharma",
      "Glenn Phillips*",
      "Suryansh Shedge",
      "Harshal Patel",
      "Jason Holder*",
      "Jayant Yadav",
      "Jos Buttler*",
      "Kagiso Rabada*",
      "Kumar Kushagra",
      "Manav Suthar",
      "Mohammad Siraj",
      "Mohd. Arshad Khan",
      "Nishant Sindhu",
      "Prasidh Krishna",
      "R. Sai Kishore",
      "Rahul Tewatia",
      "Rashid Khan*",
      "Sai Sudharsan",
      "Shubman Gill",
      "Tom Banton*",
      "Washington Sundar"
    ]
  },
  KKR: {
    purse: 4165,
    name: "Kolkata Knight Riders",
    squad: [
      "Angkrish Raghuvanshi",
      "Anukul Roy",
      "Cameron Green*",
      "Finn Allen*",
      "Harshit Rana",
      "Kartik Tyagi",
      "Manish Pandey",
      "Prashant Solanki",
      "Ramandeep Singh",
      "Rinku Singh",
      "Rovman Powell*",
      "Sarthak Ranjan",
      "Saurabh Dubey",
      "Sunil Narine*",
      "Tim Seifert*",
      "Vaibhav Arora",
      "Varun Chakaravarthy"
    ]
  },
  LSG: {
    purse: 5085,
    name: "Lucknow Super Giants",
    squad: [
      "Abdul Samad",
      "Aiden Markram*",
      "Akash Singh",
      "Akshat Raghuwanshi",
      "Arjun Tendulkar",
      "Arshin Kulkarni",
      "Ayush Badoni",
      "Digvesh Rathi",
      "Josh Inglis*",
      "Kuldeep Yadav",
      "Mayank Yadav",
      "Mohsin Khan",
      "Mukul Choudhary",
      "Nicholas Pooran*",
      "Prince Yadav",
      "Sam Curran*",
      "Shahbaz Ahmed"
    ]
  },
  MI: {
    purse: 3025,
    name: "Mumbai Indians",
    squad: [
      "Arshdeep Singh",
      "Ashwani Kumar",
      "Corbin Bosch*",
      "Jasprit Bumrah",
      "Mitchell Santner*",
      "Naman Dhir",
      "Quinton de Kock*",
      "Raghu Sharma",
      "Raj Angad Bawa",
      "Rohit Sharma",
      "Ryan Rickelton*",
      "Shardul Thakur",
      "Sherfane Rutherford*",
      "Suryakumar Yadav",
      "Tilak Varma",
      "Will Jacks*"
    ]
  },
  PBKS: {
    purse: 2460,
    name: "Punjab Kings",
    squad: [
      "Azmatullah Omarzai*",
      "Ben Dwarshuis*",
      "Cooper Connolly*",
      "Hardik Pandya",
      "Harnoor Pannu",
      "Harpreet Brar",
      "Marcus Stoinis*",
      "Musheer Khan",
      "Prabhsimran Singh",
      "Priyansh Arya",
      "Shashank Singh",
      "Shreyas Iyer",
      "Gurnoor Singh Brar",
      "Vishnu Vinod",
      "Vyshak Vijaykumar",
      "Xavier Bartlett*",
      "Yash Thakur",
      "Yuzvendra Chahal"
    ]
  },
  RCB: {
    purse: 1415,
    name: "Royal Challengers Bengaluru",
    squad: [
      "Abhinandan Singh",
      "Bhuvneshwar Kumar",
      "Devdutt Padikkal",
      "Jacob Duffy*",
      "Jitesh Sharma",
      "Jordan Cox*",
      "Josh Hazlewood*",
      "Kanishk Chouhan",
      "Krunal Pandya",
      "Nuwan Thushara*",
      "Phil Salt*",
      "Rajat Patidar",
      "Rasikh Dar",
      "Romario Shepherd*",
      "Suyash Sharma",
      "Tim David*",
      "Venkatesh Iyer",
      "Vicky Ostwal",
      "Virat Kohli",
      "Yash Dayal"
    ]
  },
  RR: {
    purse: 2705,
    name: "Rajasthan Royals",
    squad: [
      "Aman Rao Perala",
      "Brijesh Sharma",
      "Dasun Shanaka*",
      "Dhruv Jurel",
      "Donovan Ferreira*",
      "Jofra Archer*",
      "Lhuan-dre Pretorius*",
      "Manimaran Siddharth",
      "Mohammed Shami",
      "Nandre Burger*",
      "Ravi Bishnoi",
      "Ravindra Jadeja",
      "Riyan Parag",
      "Sandeep Sharma",
      "Shubham Dubey",
      "Sushant Mishra",
      "Vaibhav Sooryavanshi",
      "Yash Raj Punja",
      "Yashasvi Jaiswal"
    ]
  },
  SRH: {
    purse: 4015,
    name: "Sunrisers Hyderabad",
    squad: [
      "Abhishek Sharma",
      "Aniket Verma",
      "Brydon Carse*",
      "Eshan Malinga*",
      "Harsh Dubey",
      "Heinrich Klaasen*",
      "Ishan Kishan",
      "Khaleel Ahmed",
      "Krains Fuletra",
      "Nathan Ellis*",
      "Nitish Kumar Reddy",
      "Pat Cummins*",
      "Praful Hinge",
      "Sakib Hussain",
      "Salil Arora",
      "Shivang Kumar",
      "Smaran Ravichandran",
      "T. Natarajan"
    ]
  }
};
var rows = [
  [283, 1, "BA1", "Mayank Agarwal", "India", "Batter", "Capped", 75],
  [294, 1, "BA1", "Devon Conway", "New Zealand", "Batter", "Capped", 200],
  [4, 1, "BA1", "Karun Nair", "India", "Batter", "Capped", 75],
  [6, 1, "BA1", "Shimron Hetmyer", "West Indies", "Batter", "Capped", 200],
  [7, 1, "BA1", "Sineth Jayawardena", "Sri Lanka", "Batter", "Capped", 75],
  [8, 2, "AL1", "Ben Stokes", "England", "All-rounder", "Capped", 200],
  [9, 2, "AL1", "Deepak Hooda", "India", "All-rounder", "Capped", 75],
  [10, 2, "AL1", "Dian Forrester", "South Africa", "All-rounder", "Capped", 75],
  [11, 2, "AL1", "Duan Jansen", "South Africa", "All-rounder", "Capped", 100],
  [12, 2, "AL1", "Nathan Smith", "New Zealand", "All-rounder", "Capped", 100],
  [13, 2, "AL1", "Rachin Ravindra", "New Zealand", "All-rounder", "Capped", 200],
  [14, 2, "AL1", "Shamar Springer", "West Indies", "All-rounder", "Capped", 75],
  [297, 3, "WK1", "Rahmanullah Gurbaz", "Afghanistan", "Keeper", "Capped", 200],
  [16, 3, "WK1", "Connor Esterhuizen", "South Africa", "Keeper", "Capped", 75],
  [18, 3, "WK1", "Rahul Tripathi", "India", "Keeper", "Capped", 75],
  [19, 3, "WK1", "Shai Hope", "West Indies", "Keeper", "Capped", 200],
  [298, 3, "WK1", "Sam Harper", "Australia", "Keeper", "Capped", 75],
  [20, 4, "FA1", "Akash Deep", "India", "Pacer", "Capped", 100],
  [21, 4, "FA1", "Anrich Nortje", "South Africa", "Pacer", "Capped", 200],
  [22, 4, "FA1", "Avesh Khan", "India", "Pacer", "Capped", 200],
  [23, 4, "FA1", "Deepak Chahar", "India", "Pacer", "Capped", 200],
  [24, 4, "FA1", "Jaydev Unadkat", "India", "Pacer", "Capped", 100],
  [25, 4, "FA1", "Matheesha Pathirana", "Sri Lanka", "Pacer", "Capped", 200],
  [26, 4, "FA1", "Trent Boult", "New Zealand", "Pacer", "Capped", 200],
  [27, 4, "FA1", "Tushar Deshpande", "India", "Pacer", "Capped", 100],
  [28, 5, "SP1", "Allah Mohammad Ghazanfar", "Afghanistan", "Spinner", "Capped", 150],
  [29, 5, "SP1", "Arab Gul", "Afghanistan", "Spinner", "Capped", 75],
  [30, 5, "SP1", "Maheesh Theekshana", "Sri Lanka", "Spinner", "Capped", 100],
  [31, 5, "SP1", "Mujeeb Ur Rahman", "Afghanistan", "Spinner", "Capped", 200],
  [32, 6, "UBA1", "Himmat Singh", "India", "Batter", "Uncapped", 30],
  [33, 6, "UBA1", "Mahipal Lomror", "India", "Batter", "Uncapped", 40],
  [34, 6, "UBA1", "Nitish Rana", "India", "Batter", "Uncapped", 50],
  [35, 6, "UBA1", "Pukhraj Mann", "India", "Batter", "Uncapped", 30],
  [36, 6, "UBA1", "Sahil Parakh", "India", "Batter", "Uncapped", 30],
  [37, 6, "UBA1", "Shahrukh Khan", "India", "Batter", "Uncapped", 30],
  [38, 6, "UBA1", "Uday Saharan", "India", "Batter", "Uncapped", 30],
  [39, 6, "UBA1", "Yash Dhull", "India", "Batter", "Uncapped", 30],
  [40, 7, "UAL1", "Khilan Patel", "India", "All-rounder", "Uncapped", 30],
  [41, 7, "UAL1", "Krish Bhagat", "India", "All-rounder", "Uncapped", 30],
  [42, 7, "UAL1", "M Hemanth Reddy", "India", "All-rounder", "Uncapped", 30],
  [43, 7, "UAL1", "Manvanth Kumar", "India", "All-rounder", "Uncapped", 30],
  [44, 7, "UAL1", "Nehal Wadhera", "India", "All-rounder", "Uncapped", 30],
  [45, 7, "UAL1", "Prashant Veer", "India", "All-rounder", "Uncapped", 30],
  [46, 7, "UAL1", "Sukhdeep Singh Bajwa", "India", "All-rounder", "Uncapped", 30],
  [47, 7, "UAL1", "Vikalp Tiwari", "India", "All-rounder", "Uncapped", 30],
  [48, 8, "UWK1", "Abishek Porel", "India", "Keeper", "Uncapped", 40],
  [49, 8, "UWK1", "Bipin Saurabh", "India", "Keeper", "Uncapped", 30],
  [50, 8, "UWK1", "Mohammed Azharuddeen", "India", "Keeper", "Uncapped", 30],
  [51, 8, "UWK1", "Ravi Singh", "India", "Keeper", "Uncapped", 30],
  [52, 8, "UWK1", "SDNV Prasad", "India", "Keeper", "Uncapped", 30],
  [53, 8, "UWK1", "Siddharth Joon", "India", "Keeper", "Uncapped", 30],
  [54, 8, "UWK1", "Tejasvi Dahiya", "India", "Keeper", "Uncapped", 30],
  [55, 8, "UWK1", "Yash Dalal", "India", "Keeper", "Uncapped", 30],
  [56, 9, "UFA1", "Abhilash Shetty", "India", "Pacer", "Uncapped", 30],
  [57, 9, "UFA1", "Mohammed Izhar", "India", "Pacer", "Uncapped", 30],
  [58, 9, "UFA1", "Money Grewal", "India", "Pacer", "Uncapped", 30],
  [59, 9, "UFA1", "Naman Tiwari", "India", "Pacer", "Uncapped", 30],
  [60, 9, "UFA1", "Onkar Tarmale", "India", "Pacer", "Uncapped", 30],
  [61, 9, "UFA1", "Pratyush Kumar", "India", "Pacer", "Uncapped", 30],
  [62, 9, "UFA1", "Raj Limbani", "India", "Pacer", "Uncapped", 30],
  [63, 9, "UFA1", "Satyanarayana Raju", "India", "Pacer", "Uncapped", 30],
  [64, 10, "USP1", "Badal Rawat", "India", "Spinner", "Uncapped", 30],
  [65, 10, "USP1", "Bailapudi Yeswanth", "India", "Spinner", "Uncapped", 30],
  [66, 10, "USP1", "Gurdeep Singh Sodhi", "India", "Spinner", "Uncapped", 30],
  [67, 10, "USP1", "Kartik Chadha", "India", "Spinner", "Uncapped", 30],
  [68, 10, "USP1", "Kumar Kartikeya", "India", "Spinner", "Uncapped", 30],
  [69, 10, "USP1", "Mayank Markande", "India", "Spinner", "Uncapped", 30],
  [70, 10, "USP1", "Satvik Deswal", "India", "Spinner", "Uncapped", 30],
  [71, 10, "USP1", "Shivam Shukla", "India", "Spinner", "Uncapped", 30],
  [72, 11, "AL2", "Dan Lawrence", "England", "All-rounder", "Capped", 200],
  [73, 11, "AL2", "James Coles", "England", "All-rounder", "Capped", 75],
  [74, 11, "AL2", "Keemo Paul", "West Indies", "All-rounder", "Capped", 150],
  [76, 11, "AL2", "Nikhil Chaudhary", "Australia", "All-rounder", "Capped", 100],
  [77, 11, "AL2", "Tom Curran", "England", "All-rounder", "Capped", 200],
  [78, 11, "AL2", "Wiaan Mulder", "South Africa", "All-rounder", "Capped", 200],
  [80, 12, "FA2", "Kuldeep Sen", "India", "Pacer", "Capped", 75],
  [81, 12, "FA2", "Mahli Beardman", "Australia", "Pacer", "Capped", 200],
  [83, 12, "FA2", "Shamar Joseph", "West Indies", "Pacer", "Capped", 75],
  [84, 12, "FA2", "Shivam Mavi", "India", "Pacer", "Capped", 75],
  [85, 12, "FA2", "Sonny Baker", "England", "Pacer", "Capped", 200],
  [86, 12, "FA2", "Spencer Johnson", "Australia", "Pacer", "Capped", 200],
  [87, 12, "FA2", "Umran Malik", "India", "Pacer", "Capped", 75],
  [88, 13, "UBA2", "Aaryavir Sehwag", "India", "Batter", "Uncapped", 30],
  [89, 13, "UBA2", "Abhinav Manohar", "India", "Batter", "Uncapped", 30],
  [90, 13, "UBA2", "Ashwin Hebbar", "India", "Batter", "Uncapped", 30],
  [91, 13, "UBA2", "Atharva Taide", "India", "Batter", "Uncapped", 30],
  [92, 13, "UBA2", "Balasubramaniam Sachin", "India", "Batter", "Uncapped", 30],
  [93, 13, "UBA2", "Kodimela Himateja", "India", "Batter", "Uncapped", 30],
  [94, 13, "UBA2", "Shikhar Mohan", "India", "Batter", "Uncapped", 30],
  [95, 13, "UBA2", "Vihaan Malhotra", "India", "Batter", "Uncapped", 30],
  [96, 14, "UAL2", "Emanjot Singh Chahal", "India", "All-rounder", "Uncapped", 30],
  [97, 14, "UAL2", "Karan Lal", "India", "All-rounder", "Uncapped", 30],
  [98, 14, "UAL2", "Mangesh Yadav", "India", "All-rounder", "Uncapped", 30],
  [99, 14, "UAL2", "Md Kounain Quraishi", "India", "All-rounder", "Uncapped", 30],
  [100, 14, "UAL2", "Nachiket Bhute", "India", "All-rounder", "Uncapped", 30],
  [101, 14, "UAL2", "Samant Jakhar", "India", "All-rounder", "Uncapped", 30],
  [102, 14, "UAL2", "Sanvir Singh", "India", "All-rounder", "Uncapped", 30],
  [103, 14, "UAL2", "Yudhvir Singh", "India", "All-rounder", "Uncapped", 30],
  [104, 15, "UWK2", "Andries Gous", "USA", "Keeper", "Associate", 50],
  [105, 15, "UWK2", "Aryan Juyal", "India", "Keeper", "Uncapped", 30],
  [106, 15, "UWK2", "Harvansh Pangalia", "India", "Keeper", "Uncapped", 30],
  [107, 15, "UWK2", "Harvik Desai", "India", "Keeper", "Uncapped", 30],
  [108, 15, "UWK2", "Kunal Chandela", "India", "Keeper", "Uncapped", 30],
  [109, 15, "UWK2", "Kunal Singh Rathore", "India", "Keeper", "Uncapped", 30],
  [110, 15, "UWK2", "Robin Minz", "India", "Keeper", "Uncapped", 30],
  [111, 15, "UWK2", "Ruchit Ahir", "India", "Keeper", "Uncapped", 30],
  [112, 16, "UFA2", "Chetan Sakariya", "India", "Pacer", "Uncapped", 30],
  [113, 16, "UFA2", "Harsh Raj", "India", "Pacer", "Uncapped", 30],
  [114, 16, "UFA2", "Ishant Sharma", "India", "Pacer", "Uncapped", 50],
  [115, 16, "UFA2", "M Nidheesh", "India", "Pacer", "Uncapped", 30],
  [116, 16, "UFA2", "Rishabh Rajput", "India", "Pacer", "Uncapped", 30],
  [117, 16, "UFA2", "Safvan Patel", "India", "Pacer", "Uncapped", 30],
  [118, 16, "UFA2", "Simarjeet Singh", "India", "Pacer", "Uncapped", 30],
  [119, 16, "UFA2", "Vivek Shelar", "India", "Pacer", "Uncapped", 30],
  [120, 17, "USP2", "Amit Kumar", "India", "Spinner", "Uncapped", 30],
  [121, 17, "USP2", "Jhathavedh Subramanyan", "India", "Spinner", "Uncapped", 30],
  [122, 17, "USP2", "Karthik B Nair", "India", "Spinner", "Uncapped", 30],
  [123, 17, "USP2", "Mohit Rathee", "India", "Spinner", "Uncapped", 30],
  [124, 17, "USP2", "Rahul Bhutra", "India", "Spinner", "Uncapped", 30],
  [125, 17, "USP2", "Rohan Bhutra", "India", "Spinner", "Uncapped", 30],
  [126, 17, "USP2", "Vignesh Puthur", "India", "Spinner", "Uncapped", 30],
  [127, 17, "USP2", "Vishal Nishad", "India", "Spinner", "Uncapped", 30],
  [128, 18, "AL3", "Daniel Sams", "Australia", "All-rounder", "Capped", 150],
  [130, 18, "AL3", "Matthew Forde", "West Indies", "All-rounder", "Capped", 125],
  [131, 18, "AL3", "Mohammad Nabi", "Afghanistan", "All-rounder", "Capped", 100],
  [132, 18, "AL3", "Nqobani Mokoena", "South Africa", "All-rounder", "Capped", 75],
  [133, 18, "AL3", "Roston Chase", "West Indies", "All-rounder", "Capped", 75],
  [134, 19, "FA3", "Adam Milne", "New Zealand", "Pacer", "Capped", 200],
  [135, 19, "FA3", "Blessing Muzarabani", "Zimbabwe", "Pacer", "Capped", 75],
  [136, 19, "FA3", "Dilshan Madushanka", "Sri Lanka", "Pacer", "Capped", 75],
  [137, 19, "FA3", "Fazalhaq Farooqi", "Afghanistan", "Pacer", "Capped", 200],
  [138, 19, "FA3", "Gerald Coetzee", "South Africa", "Pacer", "Capped", 200],
  [139, 19, "FA3", "Ottneil Baartman", "South Africa", "Pacer", "Capped", 100],
  [140, 19, "FA3", "Umesh Yadav", "India", "Pacer", "Capped", 100],
  [141, 19, "FA3", "Will O'Rourke", "New Zealand", "Pacer", "Capped", 200],
  [142, 20, "UBA3", "Ajay Mandal", "India", "Batter", "Uncapped", 30],
  [143, 20, "UBA3", "Aman Mokhade", "India", "Batter", "Uncapped", 30],
  [144, 20, "UBA3", "Ankit Kumar", "India", "Batter", "Uncapped", 30],
  [145, 20, "UBA3", "Anmolpreet Singh", "India", "Batter", "Uncapped", 30],
  [146, 20, "UBA3", "Jay Jain", "India", "Batter", "Uncapped", 30],
  [147, 20, "UBA3", "Manan Vohra", "India", "Batter", "Uncapped", 30],
  [148, 20, "UBA3", "Paul Walter", "England", "Batter", "Uncapped", 50],
  [149, 20, "UBA3", "Rahul Kumar", "India", "Batter", "Uncapped", 30],
  [150, 21, "UAL3", "Arjun Rajput", "India", "All-rounder", "Uncapped", 30],
  [151, 21, "UAL3", "Ayush Vartak", "India", "All-rounder", "Uncapped", 30],
  [152, 21, "UAL3", "Deepesh Devendran", "India", "All-rounder", "Uncapped", 30],
  [153, 21, "UAL3", "Kartik Yadav", "India", "All-rounder", "Uncapped", 30],
  [154, 21, "UAL3", "Mohit Ulva", "India", "All-rounder", "Uncapped", 30],
  [155, 21, "UAL3", "R S Ambrish", "India", "All-rounder", "Uncapped", 30],
  [156, 21, "UAL3", "Tripuresh Singh", "India", "All-rounder", "Uncapped", 30],
  [157, 21, "UAL3", "Varun Bisht", "India", "All-rounder", "Uncapped", 30],
  [158, 22, "UWK3", "Abhishek Pathak", "India", "Keeper", "Uncapped", 30],
  [159, 22, "UWK3", "Aditya Raval", "India", "Keeper", "Uncapped", 30],
  [160, 22, "UWK3", "Ashish Siwach", "India", "Keeper", "Uncapped", 30],
  [161, 22, "UWK3", "Athish SR", "India", "Keeper", "Uncapped", 30],
  [162, 22, "UWK3", "Dinesh Bana", "India", "Keeper", "Uncapped", 30],
  [163, 22, "UWK3", "Hardik Tamore", "India", "Keeper", "Uncapped", 30],
  [164, 22, "UWK3", "Rituraj Sharma", "India", "Keeper", "Uncapped", 30],
  [165, 22, "UWK3", "Tushar Raheja", "India", "Keeper", "Uncapped", 30],
  [166, 23, "UFA3", "Jakeem Pollard", "West Indies", "Pacer", "Uncapped", 40],
  [167, 23, "UFA3", "KM Asif", "India", "Pacer", "Uncapped", 30],
  [168, 23, "UFA3", "Kuldip Yadav", "India", "Pacer", "Uncapped", 30],
  [169, 23, "UFA3", "Navpreet Singh", "India", "Pacer", "Uncapped", 30],
  [170, 23, "UFA3", "Pranav Ragavendra", "India", "Pacer", "Uncapped", 30],
  [171, 23, "UFA3", "Sahil Bhaskar", "India", "Pacer", "Uncapped", 30],
  [172, 23, "UFA3", "Sayan Ghosh", "India", "Pacer", "Uncapped", 30],
  [173, 23, "UFA3", "Tom Balkin", "Australia", "Pacer", "Uncapped", 30],
  [174, 24, "USP3", "Aniket Rahal", "India", "Spinner", "Uncapped", 30],
  [175, 24, "USP3", "Jassinder Singh", "India", "Spinner", "Uncapped", 30],
  [176, 24, "USP3", "Jikku Bright", "India", "Spinner", "Uncapped", 30],
  [177, 24, "USP3", "Jishan Adil", "India", "Spinner", "Uncapped", 30],
  [178, 24, "USP3", "Khairullah Nikmal", "Afghanistan", "Spinner", "Uncapped", 30],
  [179, 24, "USP3", "Mayur Patel", "India", "Spinner", "Uncapped", 30],
  [180, 24, "USP3", "Ramesh Kumar", "India", "Spinner", "Uncapped", 30],
  [181, 24, "USP3", "Tejpreet Singh", "India", "Spinner", "Uncapped", 30],
  [182, 25, "AL4", "Chris Green", "Australia", "All-rounder", "Capped", 75],
  [183, 25, "AL4", "Dunith Wellalage", "Sri Lanka", "All-rounder", "Capped", 100],
  [184, 25, "AL4", "Eathan Bosch", "South Africa", "All-rounder", "Capped", 75],
  [185, 25, "AL4", "Jason Smith", "South Africa", "All-rounder", "Capped", 75],
  [186, 25, "AL4", "Zak Foulkes", "New Zealand", "All-rounder", "Capped", 100],
  [285, 25, "AL4", "George Linde", "South Africa", "All-rounder", "Capped", 125],
  [15, 25, "AL4", "Wanindu Hasaranga", "Sri Lanka", "All-rounder", "Capped", 200],
  [187, 26, "FA4", "Billy Stanlake", "Australia", "Pacer", "Capped", 125],
  [188, 26, "FA4", "Dushmantha Chameera", "Sri Lanka", "Pacer", "Capped", 100],
  [189, 26, "FA4", "Kwena Maphaka", "South Africa", "Pacer", "Capped", 75],
  [190, 26, "FA4", "Lizaad Williams", "South Africa", "Pacer", "Capped", 75],
  [191, 26, "FA4", "Matthew Fisher", "New Zealand", "Pacer", "Capped", 100],
  [192, 27, "UBA4", "Aarya Desai", "India", "Batter", "Uncapped", 30],
  [193, 27, "UBA4", "Adarsh Singh", "India", "Batter", "Uncapped", 30],
  [194, 27, "UBA4", "Danish Malewar", "India", "Batter", "Uncapped", 30],
  [195, 27, "UBA4", "Parth Choudhary", "India", "Batter", "Uncapped", 30],
  [196, 27, "UBA4", "Rohan Kunnummal", "India", "Batter", "Uncapped", 30],
  [197, 27, "UBA4", "Sachin Yadav", "India", "Batter", "Uncapped", 30],
  [198, 27, "UBA4", "Salman Nizar", "India", "Batter", "Uncapped", 30],
  [199, 27, "UBA4", "Yajas Sharma", "India", "Batter", "Uncapped", 30],
  [200, 28, "UAL4", "Aman Bhadoriya", "India", "All-rounder", "Uncapped", 30],
  [201, 28, "UAL4", "Arjun Azad", "India", "All-rounder", "Uncapped", 30],
  [202, 28, "UAL4", "Aryaman Singh", "India", "All-rounder", "Uncapped", 30],
  [203, 28, "UAL4", "Maxwell Swaminathan", "India", "All-rounder", "Uncapped", 30],
  [204, 28, "UAL4", "Pugazhendi Akash", "India", "All-rounder", "Uncapped", 30],
  [205, 28, "UAL4", "Ritik Tada", "India", "All-rounder", "Uncapped", 30],
  [206, 28, "UAL4", "Sunny Sandhu", "India", "All-rounder", "Uncapped", 30],
  [207, 28, "UAL4", "Yash Kadam", "India", "All-rounder", "Uncapped", 30],
  [208, 29, "UFA4", "Anshuman Hooda", "India", "Pacer", "Uncapped", 30],
  [209, 29, "UFA4", "Arbind Rai", "India", "Pacer", "Uncapped", 30],
  [210, 29, "UFA4", "Atif Mushtaq", "India", "Pacer", "Uncapped", 30],
  [211, 29, "UFA4", "Ishant Bhardwaj", "India", "Pacer", "Uncapped", 30],
  [212, 29, "UFA4", "JJ Basson", "South Africa", "Pacer", "Uncapped", 30],
  [213, 29, "UFA4", "Rakshan Readdi", "India", "Pacer", "Uncapped", 30],
  [214, 29, "UFA4", "Vidwath Kaverappa", "India", "Pacer", "Uncapped", 30],
  [215, 29, "UFA4", "Vijay Kumar", "India", "Pacer", "Uncapped", 30],
  [216, 30, "FA5", "Blair Tickner", "New Zealand", "Pacer", "Capped", 100],
  [217, 30, "FA5", "Jayden Seales", "West Indies", "Pacer", "Capped", 150],
  [218, 30, "FA5", "Matthew Potts", "England", "Pacer", "Capped", 75],
  [219, 30, "FA5", "Reece Topley", "England", "Pacer", "Capped", 75],
  [220, 30, "FA5", "Richard Gleeson", "England", "Pacer", "Capped", 150],
  [286, 30, "FA5", "Hasan Mahmud", "Bangladesh", "Pacer", "Capped", 75],
  [287, 30, "FA5", "Nahid Rana", "Bangladesh", "Pacer", "Capped", 200],
  [288, 30, "FA5", "Taskin Ahmed", "Bangladesh", "Pacer", "Capped", 75],
  [221, 31, "UBA5", "Anirudh Singh", "India", "Batter", "Uncapped", 30],
  [222, 31, "UBA5", "Anmol Sharma", "India", "Batter", "Uncapped", 30],
  [223, 31, "UBA5", "Matthew de Villiers", "South Africa", "Batter", "Uncapped", 30],
  [224, 31, "UBA5", "Musaif Ajaz", "India", "Batter", "Uncapped", 30],
  [225, 31, "UBA5", "Rahul Raj Namala", "India", "Batter", "Uncapped", 30],
  [226, 32, "UAL5", "Atharva Ankolekar", "India", "All-rounder", "Uncapped", 30],
  [227, 32, "UAL5", "Daksh Kamra", "India", "All-rounder", "Uncapped", 30],
  [228, 32, "UAL5", "Dev Lakra", "India", "All-rounder", "Uncapped", 30],
  [229, 32, "UAL5", "Eden Apple Tom", "India", "All-rounder", "Uncapped", 30],
  [230, 32, "UAL5", "Jordan Thompson", "England", "All-rounder", "Uncapped", 50],
  [231, 32, "UAL5", "Madhav Singh Pathania", "India", "All-rounder", "Uncapped", 30],
  [232, 32, "UAL5", "Sairaj Patil", "India", "All-rounder", "Uncapped", 30],
  [233, 32, "UAL5", "Swapnil Singh", "India", "All-rounder", "Uncapped", 30],
  [234, 33, "UFA5", "Divansh Rawat", "India", "Pacer", "Uncapped", 50],
  [235, 33, "UFA5", "Ganesh Suthar", "India", "Pacer", "Uncapped", 30],
  [236, 33, "UFA5", "Jitender Rana", "India", "Pacer", "Uncapped", 30],
  [237, 33, "UFA5", "Lalit Yadav", "India", "Pacer", "Uncapped", 30],
  [238, 33, "UFA5", "Manit Jasrotia", "India", "Pacer", "Uncapped", 30],
  [239, 33, "UFA5", "Parush Mandal", "India", "Pacer", "Uncapped", 30],
  [240, 34, "UBA6", "Dheeraj Kumar", "India", "Batter", "Uncapped", 30],
  [241, 34, "UBA6", "S Sooraj Varma", "India", "Batter", "Uncapped", 30],
  [242, 34, "UBA6", "Shubham Khajuria", "India", "Batter", "Uncapped", 30],
  [243, 34, "UBA6", "Sumeir Zaveri", "India", "Batter", "Uncapped", 30],
  [244, 34, "UBA6", "Yash Bhatia", "India", "Batter", "Uncapped", 30],
  [289, 34, "UBA6", "Swastik Chhikara", "India", "Batter", "Uncapped", 30],
  [291, 34, "UBA6", "Abhinav Tejrana", "India", "Batter", "Uncapped", 30],
  [299, 34, "UBA6", "Joshua Brown", "Australia", "Batter", "Uncapped", 40],
  [245, 35, "UAL6", "Aman Khan", "India", "All-rounder", "Uncapped", 30],
  [246, 35, "UAL6", "Atit Sheth", "India", "All-rounder", "Uncapped", 30],
  [247, 35, "UAL6", "Chiragvir Dhindsa", "India", "All-rounder", "Uncapped", 30],
  [248, 35, "UAL6", "Hrithik Shokeen", "India", "All-rounder", "Uncapped", 30],
  [249, 35, "UAL6", "Mayank Rawat", "India", "All-rounder", "Uncapped", 30],
  [250, 35, "UAL6", "Praveen Dubey", "India", "All-rounder", "Uncapped", 30],
  [251, 35, "UAL6", "Tanush Kotian", "India", "All-rounder", "Uncapped", 30],
  [252, 35, "UAL6", "Yuvraj Chaudhary", "India", "All-rounder", "Uncapped", 30],
  [253, 36, "UFA6", "Ajay Yadav", "India", "Pacer", "Uncapped", 30],
  [254, 36, "UFA6", "Gideon Peters", "South Africa", "Pacer", "Uncapped", 30],
  [255, 36, "UFA6", "Harsh Tanna", "India", "Pacer", "Uncapped", 30],
  [256, 36, "UFA6", "Irfan Umair", "India", "Pacer", "Uncapped", 30],
  [257, 36, "UFA6", "Sayed Irfan Aftab", "India", "Pacer", "Uncapped", 30],
  [258, 36, "UFA6", "Sunil Kumar", "India", "Pacer", "Uncapped", 30],
  [292, 36, "UFA6", "Navdeep Saini", "India", "Pacer", "Uncapped", 50],
  [259, 37, "UAL7", "Divyansh Joshi", "India", "All-rounder", "Uncapped", 30],
  [260, 37, "UAL7", "Kartik Siddhu", "India", "All-rounder", "Uncapped", 30],
  [261, 37, "UAL7", "R Rajkumar", "India", "All-rounder", "Uncapped", 30],
  [262, 37, "UAL7", "Rajandeep Singh", "India", "All-rounder", "Uncapped", 30],
  [263, 37, "UAL7", "Sammar Gajjar", "India", "All-rounder", "Uncapped", 30],
  [264, 37, "UAL7", "Shubhang Hegde", "India", "All-rounder", "Uncapped", 30],
  [265, 37, "UAL7", "Vanshaj Sharma", "India", "All-rounder", "Uncapped", 30],
  [266, 37, "UAL7", "Yash Dabas", "India", "All-rounder", "Uncapped", 30],
  [267, 38, "UAL8", "Amshi de Silva", "USA", "All-rounder", "Associate", 40],
  [268, 38, "UAL8", "Aryan Pandey", "India", "All-rounder", "Uncapped", 30],
  [269, 38, "UAL8", "Ashwanth Valthapa", "India", "All-rounder", "Uncapped", 30],
  [270, 38, "UAL8", "Harsh Tyagi", "India", "All-rounder", "Uncapped", 30],
  [271, 38, "UAL8", "Luckyraj Vaghela", "India", "All-rounder", "Uncapped", 30],
  [272, 38, "UAL8", "Mopada Ravikiran", "India", "All-rounder", "Uncapped", 30],
  [273, 38, "UAL8", "Rohit Kumar", "India", "All-rounder", "Uncapped", 30],
  [274, 38, "UAL8", "Yash Rathod", "India", "All-rounder", "Uncapped", 30],
  [275, 39, "UAL9", "Ankit Dabas", "India", "All-rounder", "Uncapped", 30],
  [276, 39, "UAL9", "Irfan ul-Haq", "India", "All-rounder", "Uncapped", 30],
  [277, 39, "UAL9", "Jitender Pal", "India", "All-rounder", "Uncapped", 30],
  [278, 39, "UAL9", "Jonty Sidhu", "India", "All-rounder", "Uncapped", 30],
  [279, 39, "UAL9", "Pavan Shankar", "India", "All-rounder", "Uncapped", 30],
  [280, 39, "UAL9", "Rohan Rana", "India", "All-rounder", "Uncapped", 30],
  [281, 39, "UAL9", "Siddhant Bansal", "India", "All-rounder", "Uncapped", 30],
  [282, 39, "UAL9", "Sumit Sharma", "India", "All-rounder", "Uncapped", 30],
  [290, 39, "UAL9", "Utkarsh Singh", "India", "All-rounder", "Uncapped", 30],
  [293, 39, "UAL9", "Ajay Kookana", "India", "All-rounder", "Uncapped", 30],
  [284, 40, "BA2", "Shamim Hossain", "Bangladesh", "Batter", "Capped", 75],
  [295, 40, "BA2", "Jordan Hermann", "South Africa", "Batter", "Capped", 75],
  [296, 40, "BA2", "Tim Robinson", "New Zealand", "Batter", "Capped", 75],
  [1, 40, "BA2", "Bevon Jacobs", "New Zealand", "Batter", "Capped", 200],
  [2, 40, "BA2", "Daryl Mitchell", "New Zealand", "Batter", "Capped", 200],
  [5, 40, "BA2", "Pathum Nissanka", "Sri Lanka", "Batter", "Capped", 75],
  [300, 40, "BA2", "Pavan Rathnayake", "Sri Lanka", "Batter", "Capped", 75],
  [301, 40, "BA2", "Tawhid Hridoy", "Bangladesh", "Batter", "Capped", 75]
];
var lots = rows.map(([id, set, code, name, country, role, status, base]) => ({
  id,
  set,
  code,
  name,
  country,
  role,
  status,
  base
}));
var lotId = (lot) => "ipl27-" + String(lot.id);
var catalogue = new Map(lots.map((lot) => [lotId(lot), lot]));
var teamIds = Object.keys(franchises);
function nextOffer(base, current) {
  if (!current) return base;
  return current + (current < 100 ? 5 : current < 200 ? 10 : current < 500 ? 20 : 25);
}

// apps/web/src/studio/source.json
var source_default = {
  rel: {
    "Akash Madhwal": 0,
    "Aman Khan": 0,
    "Dian Forrester": 0,
    "Kuldip Yadav": 0,
    "Macneil Noronha": 0,
    "Matt Henry": 0,
    "Matthew Short": 0,
    "MS Dhoni": 0,
    "Prashant Veer": 0,
    "Spencer Johnson": 0,
    "Zak Foulkes": 0,
    "Abhishek Porel": 1,
    "Ajay Mandal": 1,
    "Dushmantha Chameera": 1,
    "Karun Nair": 1,
    "Mitchell Starc": 1,
    "Nitish Rana": 1,
    "Pathum Nissanka": 1,
    "Rehan Ahmed": 1,
    "Sahil Parakh": 1,
    "Connor Esterhuizen": 2,
    "Luke Wood": 2,
    "Ishant Sharma": 2,
    "Kulwant Khejroliya": 2,
    "Prithviraj Yarra": 2,
    "Shahrukh Khan": 2,
    "Ajinkya Rahane": 3,
    "Akash Deep": 3,
    "Blessing Muzarabani": 3,
    "Daksh Kamra": 3,
    "Luvnith Sisodia": 3,
    "Matheesha Pathirana": 3,
    "Mustafizur Rahman": 3,
    "Navdeep Saini": 3,
    "Rachin Ravindra": 3,
    "Rahul Tripathi": 3,
    "Tejasvi Singh": 3,
    "Umran Malik": 3,
    "Anrich Nortje": 4,
    "Avesh Khan": 4,
    "George Linde": 4,
    "Himant Singh": 4,
    "Matthew Breetzke": 4,
    "Naman Tiwari": 4,
    "Wanindu Hasaranga": 4,
    "AM Ghazanfar": 5,
    "Atharva Ankolekar": 5,
    "Danish Malewar": 5,
    "Deepak Chahar": 5,
    "Keshav Maharaj": 5,
    "Krish Bhagat": 5,
    "Mahipal Lamror": 5,
    "Mayank Markande": 5,
    "Mayank Rawat": 5,
    "Mohammad Izhar": 5,
    "Robin Minz": 5,
    "Ruchit Ahir": 5,
    "Trent Boult": 5,
    "Lockie Ferguson": 6,
    "Mitch Owen": 6,
    "Nehal Wadhera": 6,
    "Pravin Dubey": 6,
    "Pyla Avinash": 6,
    "Vishal Nishad": 6,
    "Adam Milne": 7,
    "Emanjot Chahal": 7,
    "Kuldeep Sen": 7,
    "Kwena Maphaka": 7,
    "Ravi Singh": 7,
    "Shimron Hetmyer": 7,
    "Tushar Deshpande": 7,
    "Vignesh Puthur": 7,
    "Yudhvir Charak": 7,
    "Jacob Bethell": 8,
    "Mangesh Yadav": 8,
    "Richard Gleeson": 8,
    "Satvik Deswal": 8,
    "Swapnil Singh": 8,
    "Vihaan Malhotra": 8,
    "Amit Kumar": 9,
    "David Payne": 9,
    "Dilshan Madushanka": 9,
    "Gerald Coetzee": 9,
    "Jaydev Unadkat": 9,
    "Kamindu Mendis": 9,
    "Onkar Tarmale": 9,
    "R.S.Ambrish": 9,
    "Shivam Mavi": 9,
    "Travis Head": 9
  },
  leaders: {
    "Vaibhav Sooryavanshi": [
      0,
      776,
      237.3
    ],
    "Shubman Gill": [
      0,
      732,
      163.02
    ],
    "Sai Sudharsan": [
      0,
      722,
      157.98
    ],
    "Virat Kohli": [
      0,
      675,
      165.84
    ],
    "Heinrich Klaasen": [
      0,
      624,
      160
    ],
    "Ishan Kishan": [
      0,
      602,
      182.42
    ],
    "KL Rahul": [
      0,
      593,
      174.41
    ],
    "Abhishek Sharma": [
      0,
      563,
      206.22
    ],
    "Mitchell Marsh": [
      0,
      563,
      163.18
    ],
    "Jos Buttler": [
      0,
      526,
      152.46
    ],
    "Kagiso Rabada": [
      1,
      29,
      9.68
    ],
    "Bhuvneshwar Kumar": [
      1,
      28,
      7.95
    ],
    "Jofra Archer": [
      1,
      25,
      9.31
    ],
    "Anshul Kamboj": [
      1,
      21,
      10.52
    ],
    "Rashid Khan": [
      1,
      21,
      9.07
    ],
    "Eshan Malinga": [
      1,
      20,
      9.33
    ],
    "Mohammed Siraj": [
      1,
      19,
      9.06
    ],
    "Rasikh Dar": [
      1,
      19,
      9.45
    ],
    "Kartik Tyagi": [
      1,
      18,
      9.76
    ],
    "Jason Holder": [
      1,
      17,
      7.56
    ],
    "Prince Yadav": [
      1,
      16,
      8.82
    ],
    "Prasidh Krishna": [
      1,
      16,
      10.43
    ],
    "Dhruv Jurel": [
      0,
      515,
      154.65
    ],
    "Prabhsimran Singh": [
      0,
      510,
      168.87
    ],
    "Rajat Patidar": [
      0,
      501,
      192.69
    ],
    "Shreyas Iyer": [
      0,
      498,
      168.81
    ],
    "Cooper Connolly": [
      0,
      491,
      163.12
    ]
  }
};

// apps/web/src/studio/history.json
var history_default = {
  "Abdul Samad": [
    "Abdul Samad",
    38,
    515,
    329,
    69,
    0,
    6,
    2,
    2,
    207
  ],
  "Abhinav Manohar": [
    "A Manohar",
    19,
    184,
    160,
    20,
    0,
    0,
    0,
    0,
    73
  ],
  "Abhishek Sharma": [
    "Abhishek Sharma",
    41,
    1149,
    621,
    186,
    4,
    287,
    180,
    0,
    362
  ],
  "Abishek Porel": [
    "Abishek Porel",
    32,
    661,
    441,
    93,
    0,
    0,
    0,
    0,
    276
  ],
  "Aiden Markram": [
    "AK Markram",
    37,
    913,
    673,
    108,
    5,
    187,
    127,
    1,
    354
  ],
  "Akash Deep": [
    "Akash Deep",
    9,
    25,
    12,
    4,
    5,
    343,
    165,
    13,
    49
  ],
  "Akash Singh": [
    "Akash Singh",
    9,
    0,
    0,
    0,
    9,
    287,
    181,
    6,
    59
  ],
  "Akeal Hosein": [
    "AJ Hosein",
    1,
    16,
    10,
    2,
    1,
    40,
    24,
    0,
    30
  ],
  "Aman Khan": [
    "Aman Hakim Khan",
    11,
    110,
    101,
    13,
    0,
    0,
    0,
    0,
    30
  ],
  "Angkrish Raghuvanshi": [
    "A Raghuvanshi",
    22,
    463,
    320,
    62,
    0,
    0,
    0,
    0,
    244
  ],
  "Aniket Verma": [
    "Aniket Verma",
    14,
    236,
    142,
    32,
    0,
    0,
    0,
    0,
    177
  ],
  "Anmolpreet Singh": [
    "Anmolpreet Singh",
    6,
    110,
    88,
    18,
    0,
    0,
    0,
    0,
    37
  ],
  "Anrich Nortje": [
    "A Nortje",
    18,
    41,
    37,
    6,
    18,
    741,
    414,
    151,
    42
  ],
  "Anshul Kamboj": [
    "A Kamboj",
    11,
    16,
    14,
    2,
    10,
    286,
    189,
    3,
    114
  ],
  "Anuj Rawat": [
    "Anuj Rawat",
    14,
    189,
    148,
    23,
    0,
    0,
    0,
    0,
    57
  ],
  "Anukul Roy": [
    "AS Roy",
    8,
    26,
    23,
    3,
    4,
    152,
    106,
    4,
    56
  ],
  "Arjun Tendulkar": [
    "Arjun Tendulkar",
    5,
    13,
    9,
    1,
    3,
    114,
    73,
    6,
    33
  ],
  "Arshdeep Singh": [
    "Arshdeep Singh",
    46,
    8,
    11,
    1,
    57,
    1516,
    957,
    280,
    262
  ],
  "Arshin Kulkarni": [
    "AA Kulkarni",
    2,
    9,
    8,
    2,
    0,
    0,
    0,
    0,
    37
  ],
  "Ashutosh Sharma": [
    "Ashutosh Sharma",
    24,
    393,
    240,
    52,
    0,
    0,
    0,
    0,
    211
  ],
  "Ashwani Kumar": [
    "Ashwani Kumar",
    7,
    0,
    0,
    0,
    11,
    232,
    123,
    24,
    79
  ],
  "Atharva Taide": [
    "Atharva Taide",
    10,
    260,
    177,
    38,
    0,
    4,
    1,
    1,
    50
  ],
  "Avesh Khan": [
    "Avesh Khan",
    37,
    31,
    18,
    5,
    40,
    1296,
    787,
    271,
    226
  ],
  "Axar Patel": [
    "AR Patel",
    41,
    781,
    549,
    103,
    27,
    988,
    762,
    18,
    335
  ],
  "Ayush Badoni": [
    "A Badoni",
    43,
    802,
    565,
    93,
    2,
    38,
    23,
    10,
    300
  ],
  "Ayush Mhatre": [
    "A Mhatre",
    7,
    240,
    127,
    42,
    0,
    0,
    0,
    0,
    171
  ],
  "Azmatullah Omarzai": [
    "Azmatullah Omarzai",
    17,
    99,
    74,
    13,
    12,
    465,
    288,
    42,
    156
  ],
  "Ben Stokes": [
    "BA Stokes",
    2,
    15,
    14,
    2,
    0,
    18,
    6,
    0,
    30
  ],
  "Bhuvneshwar Kumar": [
    "B Kumar",
    44,
    79,
    101,
    8,
    44,
    1441,
    960,
    275,
    242
  ],
  "Cameron Green": [
    "C Green",
    29,
    707,
    460,
    94,
    16,
    664,
    439,
    51,
    109
  ],
  "Chetan Sakariya": [
    "C Sakariya",
    3,
    4,
    6,
    1,
    3,
    128,
    66,
    24,
    22
  ],
  "Corbin Bosch": [
    "C Bosch",
    3,
    47,
    32,
    6,
    1,
    55,
    42,
    14,
    82
  ],
  "Daryl Mitchell": [
    "DJ Mitchell",
    13,
    318,
    223,
    37,
    1,
    70,
    36,
    0,
    106
  ],
  "David Miller": [
    "DA Miller",
    36,
    622,
    437,
    76,
    0,
    0,
    0,
    0,
    171
  ],
  "Deepak Chahar": [
    "DL Chahar",
    32,
    38,
    27,
    5,
    29,
    875,
    591,
    47,
    184
  ],
  "Deepak Hooda": [
    "DJ Hooda",
    30,
    260,
    236,
    27,
    0,
    45,
    30,
    0,
    89
  ],
  "Devdutt Padikkal": [
    "D Padikkal",
    28,
    546,
    417,
    76,
    0,
    0,
    0,
    0,
    200
  ],
  "Devon Conway": [
    "DP Conway",
    22,
    828,
    600,
    116,
    0,
    0,
    0,
    0,
    115
  ],
  "Dewald Brevis": [
    "D Brevis",
    9,
    294,
    184,
    38,
    0,
    0,
    0,
    0,
    182
  ],
  "Dhruv Jurel": [
    "Dhruv Jurel",
    41,
    680,
    442,
    89,
    0,
    0,
    0,
    0,
    285
  ],
  "Digvesh Rathi": [
    "DS Rathi",
    13,
    1,
    3,
    0,
    14,
    429,
    312,
    57,
    174
  ],
  "Donovan Ferreira": [
    "D Ferreira",
    3,
    9,
    14,
    0,
    0,
    0,
    0,
    0,
    38
  ],
  "Duan Jansen": [
    "D Jansen",
    1,
    0,
    0,
    0,
    1,
    53,
    24,
    15,
    30
  ],
  "Eshan Malinga": [
    "E Malinga",
    7,
    0,
    0,
    0,
    13,
    238,
    160,
    41,
    121
  ],
  "Fazalhaq Farooqi": [
    "Fazalhaq Farooqi",
    9,
    3,
    7,
    0,
    4,
    327,
    182,
    33,
    33
  ],
  "Gerald Coetzee": [
    "G Coetzee",
    14,
    31,
    33,
    4,
    15,
    472,
    273,
    65,
    96
  ],
  "Glenn Phillips": [
    "GD Phillips",
    5,
    39,
    22,
    6,
    1,
    20,
    18,
    0,
    30
  ],
  "Hardik Pandya": [
    "HH Pandya",
    45,
    786,
    541,
    100,
    28,
    957,
    576,
    61,
    318
  ],
  "Harpreet Brar": [
    "Harpreet Brar",
    34,
    138,
    108,
    18,
    26,
    711,
    523,
    45,
    165
  ],
  "Harsh Dubey": [
    "Harsh Dubey",
    3,
    0,
    0,
    0,
    5,
    98,
    60,
    0,
    54
  ],
  "Harshal Patel": [
    "HV Patel",
    41,
    40,
    51,
    3,
    54,
    1361,
    839,
    307,
    223
  ],
  "Harshit Rana": [
    "Harshit Rana",
    31,
    57,
    54,
    8,
    39,
    978,
    619,
    141,
    218
  ],
  "Heinrich Klaasen": [
    "H Klaasen",
    42,
    1414,
    815,
    181,
    0,
    0,
    0,
    0,
    389
  ],
  "Himmat Singh": [
    "Himmat Singh",
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    35
  ],
  "Hrithik Shokeen": [
    "HR Shokeen",
    8,
    23,
    17,
    4,
    3,
    187,
    114,
    0,
    30
  ],
  "Ishan Kishan": [
    "Ishan Kishan",
    44,
    1128,
    765,
    171,
    0,
    4,
    1,
    1,
    299
  ],
  "Jamie Overton": [
    "J Overton",
    3,
    15,
    7,
    2,
    0,
    83,
    36,
    0,
    28
  ],
  "Jason Holder": [
    "JO Holder",
    8,
    12,
    11,
    1,
    4,
    284,
    171,
    65,
    30
  ],
  "Jasprit Bumrah": [
    "JJ Bumrah",
    25,
    12,
    13,
    1,
    38,
    652,
    595,
    171,
    284
  ],
  "Jaydev Unadkat": [
    "JD Unadkat",
    21,
    33,
    33,
    4,
    19,
    586,
    378,
    86,
    164
  ],
  "Jitesh Sharma": [
    "JM Sharma",
    43,
    757,
    488,
    105,
    0,
    0,
    0,
    0,
    259
  ],
  "Jofra Archer": [
    "JC Archer",
    17,
    67,
    54,
    7,
    13,
    621,
    393,
    113,
    182
  ],
  "Jos Buttler": [
    "JC Buttler",
    39,
    1289,
    867,
    180,
    0,
    0,
    0,
    0,
    387
  ],
  "Josh Hazlewood": [
    "JR Hazlewood",
    15,
    1,
    3,
    0,
    25,
    462,
    318,
    80,
    185
  ],
  "Josh Inglis": [
    "JP Inglis",
    12,
    278,
    171,
    42,
    0,
    0,
    0,
    0,
    191
  ],
  "KL Rahul": [
    "KL Rahul",
    37,
    1333,
    984,
    169,
    0,
    0,
    0,
    0,
    419
  ],
  "KM Asif": [
    "KM Asif",
    4,
    0,
    2,
    0,
    3,
    138,
    84,
    14,
    30
  ],
  "Kagiso Rabada": [
    "K Rabada",
    21,
    29,
    24,
    3,
    20,
    766,
    474,
    91,
    95
  ],
  "Kartik Tyagi": [
    "Kartik Tyagi",
    4,
    0,
    0,
    0,
    1,
    143,
    61,
    9,
    31
  ],
  "Karun Nair": [
    "KK Nair",
    8,
    198,
    115,
    34,
    0,
    0,
    0,
    0,
    149
  ],
  "Khaleel Ahmed": [
    "KK Ahmed",
    37,
    1,
    2,
    0,
    41,
    1227,
    778,
    196,
    209
  ],
  "Krunal Pandya": [
    "KH Pandya",
    44,
    430,
    356,
    47,
    32,
    947,
    726,
    38,
    292
  ],
  "Kuldeep Sen": [
    "KR Sen",
    5,
    0,
    0,
    0,
    6,
    150,
    90,
    15,
    41
  ],
  "Kuldeep Yadav": [
    "Kuldeep Yadav",
    40,
    96,
    105,
    11,
    41,
    1123,
    870,
    93,
    247
  ],
  "Kumar Kartikeya": [
    "K Kartikeya",
    12,
    9,
    12,
    1,
    7,
    305,
    204,
    20,
    45
  ],
  "Kumar Kushagra": [
    "Kumar Kushagra",
    4,
    3,
    7,
    0,
    0,
    0,
    0,
    0,
    43
  ],
  "Kunal Singh Rathore": [
    "KS Rathore",
    1,
    0,
    5,
    0,
    0,
    0,
    0,
    0,
    26
  ],
  "Kwena Maphaka": [
    "KT Maphaka",
    4,
    8,
    2,
    2,
    2,
    143,
    66,
    14,
    46
  ],
  "Kyle Jamieson": [
    "KA Jamieson",
    4,
    0,
    5,
    0,
    5,
    147,
    90,
    15,
    59
  ],
  "Lalit Yadav": [
    "Lalit Yadav",
    8,
    76,
    71,
    9,
    2,
    174,
    96,
    0,
    34
  ],
  "Lizaad Williams": [
    "LB Williams",
    2,
    1,
    2,
    0,
    1,
    72,
    36,
    0,
    35
  ],
  "Lungisani Ngidi": [
    "L Ngidi",
    2,
    0,
    2,
    0,
    4,
    81,
    48,
    12,
    48
  ],
  "Madhav Tiwari": [
    "M Tiwari",
    2,
    3,
    4,
    0,
    0,
    14,
    6,
    0,
    28
  ],
  "Maheesh Theekshana": [
    "M Theekshana",
    29,
    10,
    27,
    0,
    24,
    946,
    666,
    83,
    141
  ],
  "Mahipal Lomror": [
    "MK Lomror",
    22,
    260,
    165,
    35,
    0,
    35,
    18,
    0,
    70
  ],
  "Manan Vohra": [
    "M Vohra",
    1,
    10,
    11,
    1,
    0,
    0,
    0,
    0,
    30
  ],
  "Manav Suthar": [
    "MJ Suthar",
    1,
    1,
    2,
    0,
    0,
    26,
    12,
    0,
    32
  ],
  "Manimaran Siddharth": [
    "M Siddharth",
    5,
    0,
    0,
    0,
    3,
    138,
    96,
    0,
    55
  ],
  "Manish Pandey": [
    "MK Pandey",
    14,
    294,
    242,
    32,
    0,
    0,
    0,
    0,
    91
  ],
  "Marcus Stoinis": [
    "MP Stoinis",
    43,
    956,
    621,
    134,
    10,
    401,
    234,
    28,
    226
  ],
  "Matheesha Pathirana": [
    "M Pathirana",
    30,
    0,
    0,
    0,
    45,
    964,
    661,
    331,
    191
  ],
  "Mayank Agarwal": [
    "MA Agarwal",
    18,
    429,
    331,
    56,
    0,
    0,
    0,
    0,
    108
  ],
  "Mayank Markande": [
    "M Markande",
    17,
    21,
    13,
    3,
    20,
    559,
    360,
    24,
    48
  ],
  "Mitchell Santner": [
    "MJ Santner",
    19,
    56,
    54,
    6,
    15,
    458,
    363,
    26,
    178
  ],
  "Mohammad Nabi": [
    "Mohammad Nabi",
    7,
    35,
    31,
    4,
    2,
    109,
    74,
    2,
    59
  ],
  "Mohammad Siraj": [
    "Mohammed Siraj",
    43,
    16,
    14,
    2,
    50,
    1398,
    966,
    266,
    242
  ],
  "Mohammed Shami": [
    "Mohammed Shami",
    26,
    15,
    16,
    2,
    34,
    859,
    570,
    92,
    74
  ],
  "Mohit Rathee": [
    "Mohit Rathee",
    1,
    1,
    2,
    0,
    0,
    29,
    12,
    0,
    30
  ],
  "Mohsin Khan": [
    "Mohsin Khan",
    15,
    2,
    8,
    0,
    13,
    492,
    288,
    89,
    65
  ],
  "Mujeeb Ur Rahman": [
    "Mujeeb Ur Rahman",
    1,
    0,
    0,
    0,
    1,
    28,
    12,
    0,
    25
  ],
  "Mukesh Choudhary": [
    "Mukesh Choudhary",
    3,
    0,
    0,
    0,
    1,
    98,
    42,
    6,
    30
  ],
  "Mukesh Kumar": [
    "Mukesh Kumar",
    32,
    10,
    18,
    0,
    36,
    1102,
    636,
    215,
    173
  ],
  "Musheer Khan": [
    "Musheer Khan",
    1,
    0,
    3,
    0,
    1,
    27,
    12,
    0,
    23
  ],
  "Naman Dhir": [
    "Naman Dhir",
    23,
    392,
    217,
    60,
    0,
    76,
    52,
    6,
    245
  ],
  "Nandre Burger": [
    "N Burger",
    5,
    0,
    0,
    0,
    7,
    145,
    102,
    19,
    52
  ],
  "Nathan Ellis": [
    "NT Ellis",
    12,
    1,
    7,
    0,
    15,
    401,
    276,
    73,
    47
  ],
  "Nehal Wadhera": [
    "N Wadhera",
    37,
    719,
    503,
    99,
    0,
    22,
    17,
    5,
    272
  ],
  "Nicholas Pooran": [
    "N Pooran",
    43,
    1381,
    754,
    208,
    0,
    0,
    0,
    0,
    397
  ],
  "Nitish Rana": [
    "N Rana",
    27,
    672,
    461,
    101,
    3,
    93,
    65,
    18,
    173
  ],
  "Noor Ahmad": [
    "Noor Ahmad",
    37,
    20,
    35,
    2,
    48,
    1067,
    792,
    83,
    237
  ],
  "Nuwan Thushara": [
    "N Thushara",
    8,
    0,
    0,
    0,
    9,
    283,
    180,
    60,
    77
  ],
  "Pat Cummins": [
    "PJ Cummins",
    30,
    233,
    153,
    30,
    34,
    1016,
    664,
    149,
    304
  ],
  "Phil Salt": [
    "PD Salt",
    34,
    1056,
    601,
    178,
    0,
    0,
    0,
    0,
    319
  ],
  "Praveen Dubey": [
    "P Dubey",
    2,
    16,
    20,
    2,
    2,
    39,
    30,
    0,
    34
  ],
  "Prince Yadav": [
    "Prince Yadav",
    6,
    5,
    10,
    0,
    3,
    225,
    137,
    23,
    68
  ],
  "Prithvi Shaw": [
    "PP Shaw",
    16,
    304,
    206,
    52,
    0,
    0,
    0,
    0,
    70
  ],
  "Priyansh Arya": [
    "Priyansh Arya",
    18,
    545,
    299,
    91,
    0,
    0,
    0,
    0,
    322
  ],
  "Quinton de Kock": [
    "Q de Kock",
    23,
    545,
    405,
    76,
    0,
    0,
    0,
    0,
    177
  ],
  "R. Sai Kishore": [
    "R Sai Kishore",
    20,
    18,
    16,
    2,
    26,
    530,
    345,
    48,
    179
  ],
  "Rachin Ravindra": [
    "R Ravindra",
    18,
    413,
    287,
    56,
    0,
    7,
    12,
    0,
    188
  ],
  "Rahmanullah Gurbaz": [
    "Rahmanullah Gurbaz",
    18,
    363,
    269,
    56,
    0,
    0,
    0,
    0,
    87
  ],
  "Rahul Chahar": [
    "RD Chahar",
    24,
    21,
    24,
    4,
    18,
    673,
    490,
    36,
    70
  ],
  "Rahul Tewatia": [
    "R Tewatia",
    44,
    374,
    245,
    52,
    0,
    15,
    13,
    6,
    168
  ],
  "Rahul Tripathi": [
    "RA Tripathi",
    24,
    493,
    385,
    70,
    0,
    0,
    0,
    0,
    91
  ],
  "Raj Angad Bawa": [
    "RA Bawa",
    3,
    8,
    4,
    0,
    0,
    0,
    0,
    0,
    42
  ],
  "Rajat Patidar": [
    "RM Patidar",
    30,
    707,
    440,
    93,
    0,
    0,
    0,
    0,
    291
  ],
  "Ramandeep Singh": [
    "Ramandeep Singh",
    25,
    172,
    97,
    22,
    0,
    9,
    4,
    4,
    124
  ],
  "Rashid Khan": [
    "Rashid Khan",
    44,
    272,
    159,
    40,
    46,
    1433,
    994,
    138,
    231
  ],
  "Rasikh Dar": [
    "Rasikh Salam",
    10,
    28,
    30,
    4,
    10,
    339,
    183,
    49,
    59
  ],
  "Ravi Bishnoi": [
    "Ravi Bishnoi",
    40,
    37,
    49,
    3,
    35,
    1175,
    787,
    53,
    151
  ],
  "Ravindra Jadeja": [
    "RA Jadeja",
    44,
    758,
    542,
    85,
    38,
    1124,
    851,
    28,
    370
  ],
  "Reece Topley": [
    "RJW Topley",
    6,
    3,
    6,
    0,
    5,
    222,
    120,
    25,
    34
  ],
  "Richard Gleeson": [
    "RJ Gleeson",
    3,
    2,
    2,
    0,
    2,
    110,
    68,
    16,
    40
  ],
  "Rinku Singh": [
    "RK Singh",
    41,
    848,
    564,
    111,
    0,
    0,
    0,
    0,
    218
  ],
  "Rishabh Pant": [
    "RR Pant",
    27,
    715,
    489,
    100,
    0,
    0,
    0,
    0,
    268
  ],
  "Riyan Parag": [
    "R Parag",
    36,
    1044,
    686,
    136,
    3,
    197,
    138,
    0,
    393
  ],
  "Robin Minz": [
    "R Minz",
    2,
    6,
    15,
    0,
    0,
    0,
    0,
    0,
    26
  ],
  "Rohit Sharma": [
    "RG Sharma",
    45,
    1167,
    808,
    183,
    0,
    0,
    0,
    0,
    339
  ],
  "Romario Shepherd": [
    "R Shepherd",
    15,
    127,
    46,
    22,
    7,
    310,
    156,
    26,
    139
  ],
  "Rovman Powell": [
    "R Powell",
    14,
    115,
    82,
    18,
    1,
    18,
    12,
    7,
    72
  ],
  "Ruturaj Gaikwad": [
    "RD Gaikwad",
    35,
    1295,
    894,
    170,
    0,
    0,
    0,
    0,
    211
  ],
  "Ryan Rickelton": [
    "RD Rickelton",
    14,
    388,
    257,
    64,
    0,
    0,
    0,
    0,
    240
  ],
  "Sai Sudharsan": [
    "B Sai Sudharsan",
    35,
    1648,
    1115,
    220,
    0,
    0,
    0,
    0,
    511
  ],
  "Sam Curran": [
    "SM Curran",
    32,
    660,
    506,
    78,
    27,
    1038,
    605,
    156,
    179
  ],
  "Sameer Rizvi": [
    "Sameer Rizvi",
    14,
    172,
    122,
    24,
    0,
    0,
    0,
    0,
    135
  ],
  "Sandeep Sharma": [
    "Sandeep Sharma",
    32,
    8,
    11,
    0,
    32,
    1068,
    723,
    266,
    186
  ],
  "Sanju Samson": [
    "SV Samson",
    38,
    1178,
    785,
    162,
    0,
    0,
    0,
    0,
    284
  ],
  "Sanvir Singh": [
    "Sanvir Singh",
    6,
    25,
    21,
    3,
    0,
    0,
    0,
    0,
    44
  ],
  "Shahbaz Ahmed": [
    "Shahbaz Ahmed",
    29,
    266,
    213,
    25,
    9,
    467,
    258,
    17,
    115
  ],
  "Shai Hope": [
    "SD Hope",
    9,
    183,
    122,
    24,
    0,
    0,
    0,
    0,
    77
  ],
  "Shamar Joseph": [
    "S Joseph",
    1,
    0,
    0,
    0,
    0,
    47,
    24,
    0,
    32
  ],
  "Shardul Thakur": [
    "SN Thakur",
    30,
    152,
    99,
    23,
    25,
    904,
    520,
    142,
    160
  ],
  "Shashank Singh": [
    "Shashank Singh",
    32,
    704,
    443,
    90,
    1,
    32,
    18,
    6,
    307
  ],
  "Sherfane Rutherford": [
    "SE Rutherford",
    13,
    291,
    185,
    40,
    0,
    0,
    0,
    0,
    198
  ],
  "Shimron Hetmyer": [
    "SO Hetmyer",
    40,
    651,
    430,
    79,
    0,
    0,
    0,
    0,
    221
  ],
  "Shivam Dube": [
    "S Dube",
    44,
    1171,
    778,
    146,
    1,
    47,
    18,
    0,
    293
  ],
  "Shreyas Gopal": [
    "S Gopal",
    3,
    0,
    0,
    0,
    3,
    67,
    42,
    0,
    40
  ],
  "Shreyas Iyer": [
    "SS Iyer",
    32,
    955,
    584,
    130,
    0,
    0,
    0,
    0,
    432
  ],
  "Shubham Dubey": [
    "SB Dubey",
    13,
    139,
    85,
    19,
    0,
    0,
    0,
    0,
    119
  ],
  "Shubman Gill": [
    "Shubman Gill",
    44,
    1966,
    1270,
    256,
    0,
    0,
    0,
    0,
    451
  ],
  "Simarjeet Singh": [
    "Simarjeet Singh",
    8,
    3,
    7,
    0,
    7,
    262,
    132,
    27,
    29
  ],
  "Spencer Johnson": [
    "SH Johnson",
    9,
    8,
    11,
    1,
    5,
    284,
    164,
    41,
    54
  ],
  "Sunil Narine": [
    "SP Narine",
    40,
    755,
    439,
    130,
    40,
    1102,
    888,
    50,
    389
  ],
  "Suryakumar Yadav": [
    "SA Yadav",
    43,
    1667,
    967,
    254,
    0,
    0,
    0,
    0,
    457
  ],
  "Suryansh Shedge": [
    "Suryansh Shedge",
    5,
    7,
    11,
    0,
    0,
    40,
    18,
    0,
    25
  ],
  "Suyash Sharma": [
    "Suyash Sharma",
    27,
    0,
    0,
    0,
    18,
    814,
    558,
    39,
    144
  ],
  "Swapnil Singh": [
    "Swapnil Singh",
    9,
    39,
    25,
    6,
    6,
    151,
    102,
    0,
    58
  ],
  "T. Natarajan": [
    "T Natarajan",
    29,
    0,
    0,
    0,
    30,
    928,
    603,
    232,
    88
  ],
  "Tanush Kotian": [
    "Tanush Kotian",
    1,
    24,
    31,
    3,
    0,
    0,
    0,
    0,
    38
  ],
  "Tilak Varma": [
    "Tilak Varma",
    40,
    1102,
    735,
    142,
    0,
    15,
    10,
    4,
    311
  ],
  "Tim David": [
    "TH David",
    41,
    659,
    399,
    86,
    0,
    0,
    0,
    0,
    220
  ],
  "Trent Boult": [
    "TA Boult",
    41,
    32,
    33,
    4,
    51,
    1272,
    894,
    156,
    274
  ],
  "Tristan Stubbs": [
    "T Stubbs",
    31,
    703,
    428,
    88,
    4,
    69,
    36,
    0,
    259
  ],
  "Tushar Deshpande": [
    "TU Deshpande",
    39,
    7,
    10,
    0,
    47,
    1328,
    821,
    258,
    158
  ],
  "Umran Malik": [
    "Umran Malik",
    9,
    19,
    8,
    3,
    5,
    232,
    126,
    18,
    32
  ],
  "Urvil Patel": [
    "Urvil Patel",
    3,
    68,
    32,
    11,
    0,
    0,
    0,
    0,
    82
  ],
  "Vaibhav Arora": [
    "VG Arora",
    27,
    4,
    11,
    0,
    33,
    852,
    531,
    129,
    179
  ],
  "Vaibhav Sooryavanshi": [
    "V Suryavanshi",
    7,
    252,
    122,
    42,
    0,
    0,
    0,
    0,
    183
  ],
  "Varun Chakaravarthy": [
    "CV Varun",
    41,
    2,
    10,
    0,
    58,
    1214,
    916,
    115,
    243
  ],
  "Venkatesh Iyer": [
    "VR Iyer",
    39,
    916,
    612,
    127,
    0,
    28,
    6,
    0,
    194
  ],
  "Vidwath Kaverappa": [
    "V Kaverappa",
    1,
    0,
    0,
    0,
    2,
    36,
    24,
    0,
    34
  ],
  "Vignesh Puthur": [
    "V Puthur",
    5,
    0,
    0,
    0,
    6,
    109,
    72,
    13,
    72
  ],
  "Vipraj Nigam": [
    "V Nigam",
    14,
    142,
    79,
    24,
    11,
    356,
    234,
    25,
    214
  ],
  "Virat Kohli": [
    "V Kohli",
    44,
    2037,
    1390,
    266,
    0,
    0,
    0,
    0,
    494
  ],
  "Vishnu Vinod": [
    "Vishnu Vinod",
    3,
    37,
    31,
    4,
    0,
    0,
    0,
    0,
    30
  ],
  "Washington Sundar": [
    "Washington Sundar",
    15,
    193,
    141,
    23,
    6,
    330,
    201,
    16,
    129
  ],
  "Will Jacks": [
    "WG Jacks",
    21,
    463,
    303,
    67,
    8,
    220,
    138,
    0,
    244
  ],
  "Will O'Rourke": [
    "W O'Rourke",
    3,
    0,
    0,
    0,
    6,
    132,
    62,
    14,
    40
  ],
  "Xavier Bartlett": [
    "XC Bartlett",
    4,
    11,
    15,
    1,
    2,
    96,
    60,
    0,
    48
  ],
  "Yash Dayal": [
    "Yash Dayal",
    34,
    4,
    8,
    0,
    30,
    1094,
    679,
    165,
    210
  ],
  "Yash Dhull": [
    "YV Dhull",
    4,
    16,
    23,
    1,
    0,
    0,
    0,
    0,
    30
  ],
  "Yash Thakur": [
    "Yash Thakur",
    21,
    0,
    0,
    0,
    25,
    770,
    443,
    173,
    58
  ],
  "Yashasvi Jaiswal": [
    "YBK Jaiswal",
    43,
    1619,
    1011,
    267,
    0,
    0,
    0,
    0,
    405
  ],
  "Yudhvir Singh": [
    "Yudhvir Singh",
    9,
    22,
    16,
    3,
    8,
    253,
    138,
    12,
    45
  ],
  "Yuzvendra Chahal": [
    "YS Chahal",
    44,
    0,
    0,
    0,
    55,
    1408,
    935,
    142,
    209
  ],
  "Zeeshan Ansari": [
    "Zeeshan Ansari",
    10,
    0,
    0,
    0,
    6,
    333,
    203,
    8,
    94
  ]
};

// apps/web/src/studio/pool.ts
var roles = ["Batter", "Keeper", "All-rounder", "Pacer", "Spinner"];
var byClub = (fn) => Object.fromEntries(teamIds.map((t) => [t, fn(t)]));
var tags = {
  CSK: "SPbB pAAk pSSA BKBAS k",
  DC: "bpAB KPPa PBKb aAas",
  GT: "kpAa PAAK PksP paPs ASBBKA",
  KKR: "baPK PpBs ABA b pSKpS",
  LSG: "bBpb pab sKSPp kKpAA",
  MI: "PpAP AaK s aBKPABBA",
  PBKS: "APAA baAb k b bB p k P PpS",
  RCB: "pPBP KKPa APK BpAs BA sBP",
  RR: "bpAK APKs PPSA B PbpB sB",
  SRH: "BbPP sKKP sPAP ppk s bP"
};
var prior = {
  "Jack Edwards": "SRH",
  "Rishabh Pant": "LSG",
  "Zeeshan Ansari": "SRH",
  "Harshal Patel": "SRH",
  "Suryansh Shedge": "PBKS",
  "Kuldeep Yadav": "DC",
  "Sam Curran": "RR",
  "Arshdeep Singh": "PBKS",
  "Hardik Pandya": "MI",
  "Gurnoor Singh Brar": "GT",
  "Manimaran Siddharth": "LSG",
  "Mohammed Shami": "LSG",
  "Khaleel Ahmed": "CSK",
  "Nathan Ellis": "CSK",
  "T. Natarajan": "DC"
};
var aliases = {
  "Abishek Porel": "Abhishek Porel",
  "Himmat Singh": "Himant Singh",
  "Allah Mohammad Ghazanfar": "AM Ghazanfar",
  "Mahipal Lomror": "Mahipal Lamror",
  "Mohammed Izhar": "Mohammad Izhar",
  "Praveen Dubey": "Pravin Dubey",
  "Emanjot Singh Chahal": "Emanjot Chahal",
  "Yudhvir Singh": "Yudhvir Charak",
  "R S Ambrish": "R.S.Ambrish"
};
var releaseTeams = ["CSK", "DC", "GT", "KKR", "LSG", "MI", "PBKS", "RR", "RCB", "SRH"];
var origin = {
  "Akeal Hosein": "West Indies",
  "Dewald Brevis": "South Africa",
  "Jack Edwards": "Australia",
  "Jamie Overton": "England",
  "Noor Ahmad": "Afghanistan",
  "David Miller": "South Africa",
  "Kyle Jamieson": "New Zealand",
  "Lungisani Ngidi": "South Africa",
  "Tristan Stubbs": "South Africa",
  "Glenn Phillips": "New Zealand",
  "Jason Holder": "West Indies",
  "Jos Buttler": "England",
  "Kagiso Rabada": "South Africa",
  "Rashid Khan": "Afghanistan",
  "Tom Banton": "England",
  "Cameron Green": "Australia",
  "Finn Allen": "New Zealand",
  "Rovman Powell": "West Indies",
  "Sunil Narine": "West Indies",
  "Tim Seifert": "New Zealand",
  "Aiden Markram": "South Africa",
  "Josh Inglis": "Australia",
  "Nicholas Pooran": "West Indies",
  "Sam Curran": "England",
  "Corbin Bosch": "South Africa",
  "Mitchell Santner": "New Zealand",
  "Quinton de Kock": "South Africa",
  "Ryan Rickelton": "South Africa",
  "Sherfane Rutherford": "West Indies",
  "Will Jacks": "England",
  "Azmatullah Omarzai": "Afghanistan",
  "Ben Dwarshuis": "Australia",
  "Cooper Connolly": "Australia",
  "Marcus Stoinis": "Australia",
  "Xavier Bartlett": "Australia",
  "Jacob Duffy": "New Zealand",
  "Jordan Cox": "England",
  "Josh Hazlewood": "Australia",
  "Nuwan Thushara": "Sri Lanka",
  "Phil Salt": "England",
  "Romario Shepherd": "West Indies",
  "Tim David": "Australia",
  "Dasun Shanaka": "Sri Lanka",
  "Donovan Ferreira": "South Africa",
  "Jofra Archer": "England",
  "Lhuan-dre Pretorius": "South Africa",
  "Nandre Burger": "South Africa",
  "Brydon Carse": "England",
  "Eshan Malinga": "Sri Lanka",
  "Heinrich Klaasen": "South Africa",
  "Nathan Ellis": "Australia",
  "Pat Cummins": "Australia"
};
var players = lots.map((l, id) => ({
  id,
  name: l.name,
  country: l.country,
  role: l.role,
  base: l.base,
  set: l.code,
  cap: l.status === "Capped" || l.country !== "India",
  foreign: l.country !== "India",
  owner: releaseTeams[source_default.rel[aliases[l.name] ?? l.name]]
}));
var miniSize = players.length;
for (const team of teamIds) {
  const codes = tags[team].replaceAll(" ", "");
  if (codes.length !== franchises[team].squad.length) throw Error("Role map " + team);
  franchises[team].squad.forEach((label, i) => {
    const name = label.replace("*", ""), foreign = label.endsWith("*"), code = codes[i], role = roles["BKAPS".indexOf(code.toUpperCase())], cap = foreign || code === code.toUpperCase();
    players.push({
      id: players.length,
      name,
      foreign,
      country: foreign ? origin[name] : "India",
      cap,
      role,
      base: cap ? 200 : 30,
      set: "Core",
      mini: team,
      owner: prior[name] ?? team
    });
  });
}
var candidates = byClub((t) => players.filter((p) => p.owner === t).map((p) => p.id));
var stats = players.map((p) => {
  const h = history_default[p.name];
  const lead = source_default.leaders[p.name];
  const projected = h ? Number(h[9]) : 0;
  const strength = Math.min(
    1,
    Math.max(
      0.1,
      ((p.cap ? 0.18 : 0.1) + p.base / 1e3 + (h ? Math.min(0.55, projected / 610) : 0.04)) * 0.9,
      lead?.length ? 0.59 + Math.min(0.4, lead[1] / (lead[0] ? 70 : 1800)) : 0
    )
  );
  return { strength, lead, h };
});
var count = (ids, fn) => ids.reduce((n, i) => n + Number(fn(players[i])), 0);
function retention(ids) {
  const capped = count(ids, (p) => p.cap), uncapped = ids.length - capped;
  const debit = [0, 1800, 3200, 4300, 6100, 7500][capped] + 400 * uncapped;
  return {
    capped,
    uncapped,
    debit,
    legal: ids.length <= 6 && capped <= 5 && uncapped <= 2 && new Set(ids).size === ids.length
  };
}

// apps/web/src/studio/engine.ts
var roleGoals = [5, 2, 4, 5, 3];
var plans = byClub(
  (t) => ({
    CSK: [1, 1, 1.1, 0.99, 1.19],
    DC: [1.09, 1.07, 0.97, 1, 0.98],
    GT: [1, 0.94, 1.03, 1.19, 1.06],
    KKR: [0.99, 1, 1.25, 1, 1.1],
    LSG: [0.96, 1.1, 1.17, 1, 1],
    MI: [1.08, 1, 0.94, 1.21, 0.98],
    PBKS: [1.19, 1.04, 1.06, 1.05, 1],
    RCB: [1.15, 1, 1, 1.12, 1],
    RR: [1.08, 1.07, 1, 1, 1.08],
    SRH: [1.24, 1, 1.04, 1.04, 0.9]
  })[t]
);
var roll = (key) => {
  let h = 1779033703;
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 3432918353);
  h = Math.imul(h ^ h >>> 16, 2246822507);
  return ((h ^ h >>> 13) >>> 0) / 4294967296;
};
function recommend(t) {
  const result = [];
  const grade = (i) => stats[i].strength * plans[t][roles.indexOf(players[i].role)] + (players[i].mini === t ? 0.09 : 0) + (!players[i].foreign ? 0.05 : 0);
  const order2 = [...candidates[t]].sort((a, b) => grade(b) - grade(a));
  for (const i of order2) {
    const next = retention([...result, i]);
    const delta = next.debit - retention(result).debit;
    if (next.legal && grade(i) * 1850 >= delta * (0.8 + teamIds.indexOf(t) % 4 * 0.055))
      result.push(i);
  }
  return result;
}
function limit(team, id) {
  if (!players[id] || team.ids.length >= 25 || team.ids.includes(id) || players[id].foreign && count(team.ids, (p) => p.foreign) >= 8)
    return 0;
  return Math.max(0, team.cash - 30 * Math.max(0, 17 - team.ids.length));
}
var ask = (g) => nextOffer(players[g.queue[0]]?.base ?? 0, g.price);
var canBid = (g, t) => g.phase === "bid" && t !== g.leader && !g.passed.includes(t) && ask(g) <= limit(g.teams[t], g.queue[0]);
var tieAllowed = (g, t) => g.phase === "bid" && g.leader && g.leader !== t && !g.passed.includes(t) && limit(g.teams[t], g.queue[0]) === g.price && limit(g.teams[g.leader], g.queue[0]) === g.price;
function trend(g, id) {
  const role = players[id].role;
  const recent = g.sold.filter((s) => s.winner && players[s.id].role === role).slice(-8);
  const ratio = recent.reduce(
    (v, s) => v + Math.min(2, s.price / (players[s.id].base + 1200 * stats[s.id].strength ** 2)),
    0
  );
  return (4 + ratio) / (4 + recent.length);
}
var tiers = ["Marquee", "Established", "Squad", "Emerging"];
var tierShare = [0.03, 0.1, 0.3, 1];
var bands = {
  // [low, high] for overseas, capped Indian, uncapped Indian
  Marquee: [
    [500, 1100],
    [600, 1200],
    [500, 900]
  ],
  Established: [
    [300, 600],
    [350, 700],
    [200, 450]
  ],
  Squad: [
    [200, 450],
    [200, 500],
    [80, 300]
  ],
  Emerging: [
    [0, 200],
    [0, 200],
    [0, 80]
  ]
};
var auctionPool = players.filter((p) => !p.mini).map((p) => p.id).sort((a, b) => stats[b].strength - stats[a].strength || a - b);
var tierFloor = tierShare.map(
  (share) => stats[auctionPool[Math.min(auctionPool.length - 1, Math.ceil(share * auctionPool.length) - 1)]].strength
);
var category = players.map((p) => {
  const q = stats[p.id].strength, tier = Math.max(
    0,
    tierFloor.findIndex((floor2) => q >= floor2)
  ), top = tier ? tierFloor[tier - 1] : 1, position = Math.min(
    1,
    Math.max(0, (q - tierFloor[tier]) / Math.max(0.01, top - tierFloor[tier]))
  ), [low, high] = bands[tiers[tier]][p.foreign ? 0 : p.cap ? 1 : 2], floor = Math.max(low, p.base);
  return {
    tier,
    label: tiers[tier] + (p.foreign ? " overseas" : p.cap ? " capped" : " uncapped"),
    anchor: Math.max(
      p.base,
      Math.round((floor + (Math.max(floor, high) - floor) * position) / 5) * 5
    )
  };
});
var indexMemo = /* @__PURE__ */ new WeakMap();
function marketIndex(g) {
  const key = g.sold.length + ":" + g.round + ":" + g.queue.length, memo = indexMemo.get(g);
  if (memo?.key === key) return memo.value;
  const open2 = teamIds.reduce((v, t) => v + Math.max(0, 25 - g.teams[t].ids.length), 0), cash = teamIds.reduce((v, t) => v + g.teams[t].cash, 0), demand = g.queue.concat(g.pending).map((i) => category[i].anchor).sort((a, b) => b - a).slice(0, open2).reduce((v, x) => v + x, 0);
  const value = Math.min(1.6, Math.max(0.8, 1 + 0.45 * (cash / Math.max(1, demand) - 1)));
  indexMemo.set(g, { key, value });
  return value;
}
var moods = [
  {
    name: "Pace famine",
    note: "Overseas quicks are scarce; desks chase them hard.",
    lift: (i) => players[i].foreign && players[i].role === "Pacer" ? 1.35 : 1
  },
  {
    name: "Spin-friendly season",
    note: "Slow pitches make proven spinners premium.",
    lift: (i) => players[i].role === "Spinner" ? 1.3 : 1
  },
  {
    name: "Finisher hunt",
    note: "Desks want power at the death: batters and keepers rise.",
    lift: (i) => ["Batter", "Keeper"].includes(players[i].role) ? 1.2 : 1
  },
  {
    name: "All-rounder premium",
    note: "Two-skill players stretch thin squads further.",
    lift: (i) => players[i].role === "All-rounder" ? 1.25 : 1
  },
  {
    name: "Youth movement",
    note: "Uncapped Indian talent draws long bidding.",
    lift: (i) => !players[i].cap ? 1.4 : 1
  },
  {
    name: "Home core",
    note: "Capped Indians are prized; overseas demand cools.",
    lift: (i) => players[i].foreign ? 0.9 : players[i].cap ? 1.2 : 1
  },
  { name: "Tight purses", note: "Desks are cautious; prices settle lower.", lift: () => 0.88 },
  { name: "Big-money room", note: "Owners have licence to spend.", lift: () => 1.15 }
];
function pickMoods(seed) {
  const first = Math.floor(roll(seed + "mood") * moods.length);
  let second = Math.floor(roll(seed + "mood2") * (moods.length - 1));
  if (second >= first) second++;
  if ([first, second].sort().join() === "6,7") second = (first + 3) % 6;
  return [first, second];
}
var moodLift = (g, id) => (g.market ?? []).reduce((v, m) => v * (moods[m]?.lift(id) ?? 1), 1);
function scarcity(g, id) {
  const p = players[id], r = roles.indexOf(p.role), tier = category[id].tier;
  const supply = g.queue.concat(g.pending).filter(
    (i) => players[i].role === p.role && players[i].foreign === p.foreign && category[i].tier <= tier + 1
  ).length;
  const demand = teamIds.filter((t) => {
    const team = g.teams[t];
    return count(team.ids, (x) => x.role === p.role) < roleGoals[r] && limit(team, id) >= category[id].anchor * 0.5;
  }).length;
  return Math.min(1.4, Math.max(0.8, ((demand + 1) / (supply + 1)) ** 0.35));
}
function budgetPlan(g, t, id) {
  const team = g.teams[t], p = players[id], index = marketIndex(g), left = g.queue.concat(g.pending).filter((x) => x !== id);
  let committed = 0, spots = 0;
  roles.forEach((role, i) => {
    const need = roleGoals[i] - count(team.ids, (x) => x.role === role) - (role === p.role ? 1 : 0);
    if (need <= 0) return;
    const options = left.filter((x) => players[x].role === role && limit(team, x) >= players[x].base).map((x) => category[x].anchor).sort((a, b) => a - b);
    const pick = options.slice(Math.floor(options.length * 0.6)).slice(-need);
    committed += pick.reduce((v, x) => v + x * index, 0);
    spots += need;
  });
  const filler = Math.max(0, 18 - team.ids.length - 1 - spots) * 30;
  return Math.max(p.base, Math.round(team.cash - committed - filler));
}
function appraisal(g, t, id) {
  const p = players[id], team = g.teams[t], r = roles.indexOf(p.role), depth = count(team.ids, (x) => x.role === p.role);
  const gap = roleGoals[r] - depth;
  const supply = g.queue.concat(g.pending).filter(
    (i) => players[i].role === p.role && stats[i].strength >= stats[id].strength * 0.9
  ).length;
  const market = trend(g, id);
  const need = gap <= 0 ? 0.51 : 1 + Math.min(0.28, gap * 0.07);
  const competing = teamIds.filter(
    (c) => c !== t && count(g.teams[c].ids, (x) => x.role === p.role) < roleGoals[r] && limit(g.teams[c], id) >= p.base
  ).length;
  const value = (p.base * 0.71 + 1550 * stats[id].strength ** 2.2) * plans[t][r] * need * (0.78 + 0.22 * market) * (1 + Math.min(0.3, competing / (supply + 4) * 0.18)) * (p.foreign && count(team.ids, (x) => x.foreign) > 5 ? 0.77 : 1);
  const rivalry = teamIds.filter(
    (c) => c !== t && g.observations[c][r] >= 2 && limit(g.teams[c], id) >= p.base
  ).length;
  const budget = Math.max(
    p.base,
    team.cash * (g.mode === "mega" ? 0.11 + 0.42 / Math.max(1, 21 - team.ids.length) : 0.34 + 0.5 / Math.max(1, 22 - team.ids.length))
  );
  if (g.mode === "mini") {
    const c = category[id], open2 = Math.max(1, 25 - team.ids.length), league = teamIds.reduce((v, x) => v + g.teams[x].cash, 0) / Math.max(
      1,
      teamIds.reduce((v, x) => v + Math.max(0, 25 - g.teams[x].ids.length), 0)
    ), health = Math.min(1.1, Math.max(0.9, 1 + 0.2 * (team.cash / open2 / Math.max(1, league) - 1))), price = c.anchor * marketIndex(g) * (gap > 0 ? 1.1 : 0.65) * scarcity(g, id) * moodLift(g, id) * health * Math.sqrt(plans[t][r]) * (p.foreign && count(team.ids, (x) => x.foreign) > 5 ? 0.85 : 1);
    return {
      gap,
      supply,
      market,
      depth,
      competing,
      rivalry,
      value: Math.min(limit(team, id), Math.max(p.base, Math.round(price / 5) * 5))
    };
  }
  return {
    gap,
    supply,
    market,
    depth,
    competing,
    rivalry,
    value: Math.min(
      limit(team, id),
      Math.round(Math.min(value * (1 + Math.min(0.11, rivalry * 0.02)), budget) / 5) * 5
    )
  };
}
function ceiling(e, t, id) {
  const g = e.g, team = g.teams[t], p = players[id], cap = limit(team, id);
  if (cap < p.base) return 0;
  const a = appraisal(g, t, id), key = e.seed + ":" + t + ":" + id + ":" + g.round;
  const short = team.ids.length < 18;
  const crowded = team.ids.length >= 22;
  const interest = g.mode === "mini" ? (0.018 + stats[id].strength ** 2 * 0.36 + (a.gap > 0 ? 0.062 : 0) + (short ? 0.072 : 0) + (g.round === 1 ? 0.07 : 0)) * (crowded ? 0.58 : 1) : 0.048 + stats[id].strength * 0.17 + (a.gap > 0 ? 0.08 : 0) + (short ? 0.096 : 0) + (p.owner === t ? 0.2 : 0);
  const buzz = roll(e.seed + "market" + id + ":" + g.round);
  const likely = g.mode === "mini" ? interest * 0.41 + (buzz > 0.73 ? 0.4 : 0) + (buzz > 0.93 ? 0.19 : 0) : interest;
  const note = e.advice[t];
  const priority = e.books[t].indexOf(id);
  const chosen = priority === 0 && a.gap > 0 || note && note.expires >= g.sold.length && note.order.includes(id);
  const depth = roles.map((role) => count(team.ids, (x) => x.role === role)), r = roles.indexOf(p.role), open2 = 25 - team.ids.length, gaps = depth.reduce((v, d, i) => v + Math.max(0, roleGoals[i] - d), 0);
  if (g.mode === "mini" && a.gap <= 0 && open2 <= gaps) return 0;
  if (g.mode === "mini" && depth[r] >= roleGoals[r] + 2 && stats[id].strength < 0.65) return 0;
  if (g.mode === "mini" && g.round < 2 && stats[id].strength < 0.3 && team.cash / Math.max(1, open2) > 250)
    return 0;
  const needed = g.mode === "mini" && stats[id].strength >= 0.45 && (a.gap > 0 || open2 > gaps);
  if (!chosen && !needed && roll(key) > likely && !(g.round >= 2 && short && !p.foreign)) return 0;
  const plan = id === g.queue[0] && g.phase !== "nominate" ? strategy(g, t, note) : void 0;
  const protectedFunds = e.books[t].filter((i) => i !== id && players[i].role !== p.role).slice(0, 2).reduce((v, i) => v + players[i].base, 0);
  const reserve = short && g.round >= 2 ? 0 : Math.max(protectedFunds, plan?.reserve ?? 0);
  const available = Math.min(cap, Math.max(0, team.cash - reserve));
  if (available < p.base) return 0;
  return Math.min(
    available,
    // Desks only stretch as far as their plan for the remaining gaps allows.
    g.mode === "mini" ? budgetPlan(g, t, id) : available,
    Math.max(
      p.base,
      Math.round(
        (priority === 0 ? g.mode === "mini" ? 1.05 : 1.1 : priority > 0 ? 1.03 : 1) * (plan?.adjust ?? 1) * (g.mode === "mini" ? (
          // A bidding war only lifts top-tier lots that the desk still needs.
          a.value * (buzz > 0.9 && a.gap > 0 && category[id].tier <= 1 ? 1.1 : 1) * // Room personality: some owners chase, some hold back (private to this desk).
          [1.06, 1, 0.94][Math.floor(roll(e.seed + "temper" + t) * 3)]
        ) : a.value) * (g.mode === "mini" ? 0.9 + 0.2 * roll(key + "max") : 0.7 + 0.74 * roll(key + "max"))
      )
    )
  );
}
function bots(e) {
  return teamIds.filter((t) => !e.g.humans.includes(t) || e.auto.includes(t));
}
function enter(e, phase, ms, actor = null) {
  const g = e.g;
  g.seq++;
  g.phase = phase;
  g.actor = actor;
  g.remaining = g.span = ms;
  e.botIn = 850 + Math.floor(roll(e.seed + "-" + g.seq) * 830);
}
function create(mode, humans, seed) {
  const teams = byClub((t) => {
    const ids = mode === "mini" ? players.filter((p) => p.mini === t).map((p) => p.id) : [];
    return {
      ids,
      held: [...ids],
      cash: mode === "mini" ? franchises[t].purse : 12e3,
      matched: [],
      rtm: 0
    };
  });
  const e = {
    advice: {},
    books: byClub(() => []),
    seed,
    botIn: 0,
    forms: {},
    envelopes: {},
    auto: [],
    g: {
      mode,
      observations: byClub(() => roles.map(() => 0)),
      teams,
      humans,
      phase: "retain",
      seq: 0,
      remaining: 0,
      span: 0,
      round: 0,
      queue: [],
      pending: [],
      sold: [],
      price: 0,
      leader: null,
      bids: [],
      passed: [],
      actor: null,
      ready: [],
      tied: [],
      premium: 0,
      via: "",
      paused: false,
      market: mode === "mini" ? pickMoods(seed) : []
    }
  };
  if (mode === "mini") order(e);
  else enter(e, "retain", 18e4);
  return e;
}
function order(e) {
  const g = e.g, mega = g.mode === "mega";
  if (mega)
    for (const t of teamIds) {
      const ids = e.forms[t] ?? recommend(t);
      g.teams[t] = {
        held: ids,
        ids: [...ids],
        cash: 12e3 - retention(ids).debit,
        rtm: 6 - ids.length,
        matched: []
      };
    }
  const owned = new Set(teamIds.flatMap((t) => g.teams[t].ids));
  const pool = players.filter((p) => !owned.has(p.id)).map((p) => p.id);
  if (mega)
    pool.sort(
      (a, b) => Number(players[b].cap) - Number(players[a].cap) || stats[b].strength - stats[a].strength || a - b
    );
  const cut = mega ? Math.min(pool.length, 205) : 87;
  g.queue = pool.slice(0, cut);
  g.pending = pool.slice(cut);
  if (!mega && pool.length !== miniSize) throw Error("Pool mismatch");
  e.forms = {};
  g.ready = [];
  open(e);
}
function open(e) {
  const g = e.g;
  g.price = 0;
  g.leader = null;
  g.bids = [];
  g.passed = [];
  g.premium = 0;
  g.via = "";
  g.tied = [];
  e.envelopes = {};
  if (teamIds.every((t) => g.teams[t].ids.length === 25)) {
    g.queue = [];
    enter(e, "end", 0);
    return;
  }
  if (g.queue.length) {
    enter(e, "bid", g.round ? 6500 : 9500);
    rebuild(e);
    return;
  }
  const purchased = new Set(g.sold.filter((s) => s.winner).map((s) => s.id));
  const unsold = Array.from(
    new Set(g.sold.filter((s) => !s.winner && !purchased.has(s.id)).map((s) => s.id))
  );
  const short = teamIds.some((t) => g.teams[t].ids.length < 18);
  if (g.round >= 3 || g.round >= 2 && !short && !g.sold.some((s) => s.round === g.round && s.winner)) {
    enter(e, "end", 0);
    return;
  }
  g.round++;
  g.queue = [.../* @__PURE__ */ new Set([...g.pending, ...unsold])].filter(
    (i) => teamIds.some((t) => limit(g.teams[t], i) >= players[i].base)
  );
  g.pending = [];
  if (!g.queue.length) {
    enter(e, "end", 0);
    return;
  }
  g.ready = [];
  e.forms = {};
  enter(e, "nominate", 9e4);
}
function resolveForms(e) {
  const g = e.g;
  if (g.phase === "retain") {
    order(e);
    return;
  }
  const selected = new Set(Object.values(e.forms).flat());
  for (const t of bots(e))
    for (const i of e.books[t])
      if (g.queue.includes(i) && limit(g.teams[t], i) >= players[i].base) selected.add(i);
  for (const t of bots(e)) {
    const needed = Math.max(0, 18 - g.teams[t].ids.length);
    const options = g.queue.filter((i) => ceiling(e, t, i) >= players[i].base).sort((a, b) => stats[b].strength - stats[a].strength);
    for (const i of options.slice(0, Math.min(25 - g.teams[t].ids.length + 3, needed + 7)))
      selected.add(i);
  }
  const queue = g.queue.filter((i) => selected.has(i));
  g.pending = g.queue.filter((i) => !selected.has(i));
  g.queue = queue;
  g.ready = [];
  e.forms = {};
  if (!queue.length) {
    enter(e, "end", 0);
    return;
  }
  open(e);
}
function raise(e, t) {
  const g = e.g;
  if (!g.bids.some((b) => b.team === t))
    g.observations[t][roles.indexOf(players[g.queue[0]].role)]++;
  g.price = ask(g);
  g.leader = t;
  g.bids.unshift({ team: t, price: g.price });
  enter(e, "bid", g.round ? 6500 : 9500);
  for (const club of teamIds) {
    if (club !== t && e.books[club].includes(g.queue[0]) && ceiling(e, club, g.queue[0]) < ask(g))
      e.books[club] = e.books[club].filter((i) => i !== g.queue[0]);
  }
}
function rtmEligible(g) {
  const p = players[g.queue[0]], t = p?.owner;
  if (!t || g.mode !== "mega" || !g.leader || t === g.leader) return null;
  const team = g.teams[t];
  if (team.rtm <= 0 || limit(team, p.id) < g.price) return null;
  return retention([...team.held, ...team.matched, p.id]).legal ? t : null;
}
function close(e) {
  const t = rtmEligible(e.g);
  if (t) enter(e, "intent", 12e3, t);
  else award(e);
}
function award(e) {
  const g = e.g, id = g.queue[0], t = g.leader;
  if (t) {
    const a = g.teams[t];
    if (g.price > limit(a, id) || g.price < players[id].base) throw Error("Invalid award");
    a.cash -= g.price;
    a.ids.push(id);
    if (g.via === "RTM") {
      a.rtm--;
      a.matched.push(id);
    }
  }
  g.sold.push({ id, winner: t, price: g.price, round: g.round, via: g.via, premium: g.premium });
  enter(e, "hammer", 3200);
}
function finalOffer(e, price) {
  const g = e.g, lead = g.leader, owner = players[g.queue[0]].owner;
  if (price > g.price) {
    g.price = price;
    g.bids.unshift({ team: lead, price });
  }
  if (price > limit(g.teams[owner], g.queue[0])) award(e);
  else enter(e, "match", 12e3, owner);
}
function answer(e, yes) {
  const g = e.g;
  if (g.phase === "intent" && yes) enter(e, "final", 12e3, g.leader);
  else if (g.phase === "final") finalOffer(e, g.price);
  else {
    if (g.phase === "match" && yes) {
      g.leader = g.actor;
      g.via = "RTM";
      g.bids.unshift({ team: g.actor, price: g.price });
    }
    award(e);
  }
}
function seals(e) {
  const g = e.g;
  const best = Math.max(...g.tied.map((t) => e.envelopes[t] ?? 0));
  const winners = g.tied.filter((t) => e.envelopes[t] === best);
  if (winners.length > 1) {
    g.tied = winners;
    e.envelopes = {};
    g.ready = [];
    enter(e, "sealed", 14e3);
    return;
  }
  if (winners.length) g.leader = winners[0];
  g.premium = best;
  g.via = "Tie-break";
  g.ready = [];
  g.tied = [];
  e.envelopes = {};
  close(e);
}
function expire(e) {
  const g = e.g;
  switch (g.phase) {
    case "bid":
      close(e);
      break;
    case "sealed":
      seals(e);
      break;
    case "retain":
    case "nominate":
      resolveForms(e);
      break;
    case "hammer":
      g.queue.shift();
      open(e);
      break;
    case "end":
      break;
    default:
      answer(e, false);
  }
}
function robots(e) {
  const g = e.g, ai = bots(e), id = g.queue[0];
  e.botIn = 1e9;
  if (g.phase === "bid") {
    const eligible = ai.filter((t) => canBid(g, t) && ceiling(e, t, id) >= ask(g));
    if (eligible.length) {
      raise(e, eligible[Math.floor(roll(e.seed + g.seq + "turn") * eligible.length)]);
      return;
    }
    const tie = ai.find((t) => tieAllowed(g, t) && ceiling(e, t, id) >= g.price);
    if (tie) {
      g.tied = [g.leader, tie];
      enter(e, "sealed", 14e3);
    }
  } else if (g.phase === "sealed") {
    for (const t of g.tied)
      if (ai.includes(t) && !g.ready.includes(t)) {
        e.envelopes[t] = 1 + Math.floor(100 * roll(e.seed + t + g.seq));
        g.ready.push(t);
      }
    if (g.ready.length === g.tied.length) seals(e);
  } else if (g.actor && ai.includes(g.actor)) {
    const top = Math.max(ceiling(e, g.actor, id), strategy(g, g.actor, e.advice[g.actor]).ceiling);
    if (g.phase === "final") finalOffer(e, Math.max(g.price, Math.floor(top / 5) * 5));
    else answer(e, top >= g.price);
  } else if (["retain", "nominate"].includes(g.phase) && g.humans.every((t) => ai.includes(t) || g.ready.includes(t)))
    resolveForms(e);
}
function advanceClock(e, dt) {
  const g = e.g;
  if (g.paused) return;
  while (dt > 0 && g.phase !== "end") {
    const step = Math.min(dt, g.remaining, e.botIn ?? Infinity);
    dt -= step;
    g.remaining -= step;
    e.botIn = (e.botIn ?? Infinity) - step;
    if (g.remaining <= 0) expire(e);
    else if (e.botIn <= 0) robots(e);
  }
}
function act(e, t, a, solo = false) {
  const g = e.g, id = g.queue[0], ids = a.ids ?? [];
  if (!g.humans.includes(t) || g.phase === "end") return false;
  if (a.type === "pause" && t === g.humans[0]) {
    g.paused = !g.paused;
    g.seq++;
    return true;
  }
  if (g.paused) return false;
  if (a.type === "auto" && solo && g.phase === "bid") {
    const round = g.round;
    e.auto = [t];
    let n = 0;
    while (!["nominate", "retain", "end"].includes(g.phase) && g.round === round && g.remaining > 0 && n++ < 2e4) {
      e.botIn = 0;
      advanceClock(e, Math.min(g.remaining, 100));
      if (e.botIn >= 1e8) advanceClock(e, g.remaining);
    }
    e.auto = [];
    return true;
  }
  if (g.phase === "bid") {
    if (a.type === "bid" && canBid(g, t)) {
      raise(e, t);
      return true;
    }
    if (a.type === "pass" && t !== g.leader && !g.passed.includes(t)) {
      g.passed.push(t);
      return true;
    }
    if (a.type === "seal" && tieAllowed(g, t)) {
      g.tied = [g.leader, t];
      enter(e, "sealed", 14e3);
      return true;
    }
    if (a.type === "finish" && solo) {
      if (t !== g.leader && !g.passed.includes(t)) g.passed.push(t);
      while (e.g.phase === "bid")
        advanceClock(e, Math.min(g.remaining, e.botIn ?? Infinity) || 0.1);
      return true;
    }
  }
  if (g.phase === "hammer" && a.type === "next" && solo) {
    expire(e);
    return true;
  }
  if (g.phase === "sealed" && a.type === "seal" && g.tied.includes(t) && !g.ready.includes(t) && Number.isInteger(a.amount) && a.amount > 0 && a.amount <= 1e4) {
    e.envelopes[t] = a.amount;
    g.ready.push(t);
    if (g.ready.length === g.tied.length) seals(e);
    return true;
  }
  if (g.actor === t) {
    if (g.phase === "final" && a.type === "jump" && Number.isInteger(a.amount) && a.amount >= g.price && a.amount <= limit(g.teams[t], id)) {
      finalOffer(e, a.amount);
      return true;
    }
    if ((g.phase === "intent" || g.phase === "match") && ["accept", "decline"].includes(a.type)) {
      answer(e, a.type === "accept");
      return true;
    }
  }
  if ((g.phase === "retain" && a.type === "hold" || g.phase === "nominate" && a.type === "nominate") && !g.ready.includes(t) && Array.isArray(ids) && ids.length <= players.length && ids.every(
    (i) => Number.isInteger(i) && (g.phase === "retain" ? candidates[t] : g.queue).includes(i)
  ) && (g.phase !== "retain" || retention(ids).legal)) {
    e.forms[t] = [...ids];
    g.ready.push(t);
    if (g.humans.every((c) => g.ready.includes(c) || e.auto.includes(c))) resolveForms(e);
    return true;
  }
  return false;
}
function analyst(g, t) {
  const team = g.teams[t], lot = g.queue[0];
  const gaps = roles.map((role, r) => ({
    role,
    gap: roleGoals[r] - count(team.ids, (p) => p.role === role),
    priority: (roleGoals[r] - count(team.ids, (p) => p.role === role)) / roleGoals[r] * plans[t][r]
  })).sort((a, b) => b.priority - a.priority);
  const open2 = g.queue.concat(g.pending).filter((i) => i !== lot && limit(team, i) >= players[i].base);
  const need = gaps.find((x) => x.gap > 0 && open2.some((i) => players[i].role === x.role))?.role ?? players[lot]?.role ?? roles[0];
  const focus = players[lot]?.role ?? need;
  const targets = open2.filter((i) => players[i].role === need || players[i].role === focus);
  const evaluate = (id) => {
    const p = players[id];
    return stats[id].strength * plans[t][roles.indexOf(p.role)] + (p.role === need ? 0.22 : 0) + (p.owner === t ? 0.06 : 0) - (p.foreign ? 0.045 : 0) - p.base / Math.max(500, team.cash) * 0.34;
  };
  targets.sort((a, b) => evaluate(b) - evaluate(a));
  const backups2 = gaps.some((x) => x.role === focus && x.gap > 0) ? targets.filter((i) => players[i].role === focus).slice(0, 2) : [];
  const prospects = Array.from(/* @__PURE__ */ new Set([...backups2, ...targets])).slice(0, 7);
  const reserve = Math.min(
    Math.max(0, team.cash - 30 * Math.max(0, 17 - team.ids.length)),
    prospects.filter((i) => players[i].role !== focus).slice(0, 2).reduce((v, i) => v + players[i].base, 0)
  );
  return { need, gaps, prospects, reserve };
}
function strategy(g, t, note) {
  const id = g.queue[0], p = players[id], team = g.teams[t], a = appraisal(g, t, id), report = analyst(g, t);
  const allowed = limit(team, id);
  const current = note && note.expires >= g.sold.length && note.order.some((i) => i === id || report.prospects.includes(i)) ? note : void 0;
  const order2 = Array.from(
    /* @__PURE__ */ new Set([
      ...(current?.order ?? []).filter((i) => report.prospects.includes(i)),
      ...report.prospects
    ])
  );
  const pressure = new Set(g.bids.filter((b) => b.team !== t).map((b) => b.team)).size;
  const substitute = order2.find((i) => players[i].role === p.role);
  const pivot = substitute !== void 0 && stats[substitute].strength >= stats[id].strength * 0.94 && pressure >= 2;
  const scarce = a.gap > 0 && a.supply < 3;
  const adjust = (current?.order.includes(id) || current?.role === p.role ? current.factor : 1) * (pivot ? 0.89 : scarce && g.mode !== "mini" ? 1.12 : 1);
  const maxSpend = Math.max(0, Math.min(allowed, team.cash - report.reserve));
  const ceiling2 = Math.min(maxSpend, Math.round(a.value * adjust / 5) * 5);
  const pursue = ceiling2 >= (g.leader === t || g.actor === t ? g.price : ask(g)) && !g.passed.includes(t) && g.phase !== "hammer";
  const shortlist = (pursue ? [id, ...order2] : order2).slice(0, 3);
  const why = !allowed ? "No legal room for this player" : g.phase === "hammer" ? "Rebuilding after the hammer" : g.passed.includes(t) ? "You passed this lot" : !pursue ? "Price exceeds our valuation" : pivot ? "Comparable option available" : scarce ? "Few replacements remain" : a.gap > 0 ? "Fills a role shortage" : "Depth signing only";
  return { ...a, ...report, shortlist, ceiling: ceiling2, adjust, pressure, why, pursue, advice: current };
}
function rebuild(e, only) {
  const g = e.g;
  for (const t of only ? [only] : teamIds) {
    const team = g.teams[t], prior2 = e.books[t], won = g.sold.at(-1)?.winner === t;
    const active = g.queue.concat(g.pending).filter((i) => limit(team, i) >= players[i].base);
    const notes = e.advice[t];
    const suggested = notes && notes.expires >= g.sold.length ? notes.order : [];
    const relevant = active.filter((i) => {
      const role = players[i].role;
      return count(team.ids, (p) => p.role === role) < roleGoals[roles.indexOf(role)];
    });
    const viable = relevant.length ? relevant : active;
    const rank = (i) => {
      const p = players[i], r = roles.indexOf(p.role);
      const depth = count(team.ids, (v) => v.role === p.role);
      return (stats[i].strength + 0.38 * (1 - depth / roleGoals[r])) * plans[t][r] + (p.owner === t ? 0.06 : 0) - p.base / Math.max(500, team.cash) * 0.4;
    };
    const score = new Map(viable.map((i) => [i, rank(i)]));
    viable.sort((a, b) => score.get(b) - score.get(a));
    e.books[t] = [.../* @__PURE__ */ new Set([...suggested, ...won ? [] : prior2, ...viable])].filter((i) => score.has(i)).slice(0, 5);
  }
}

// apps/web/src/studio/strategist.ts
function brief(e, t) {
  const g = e.g, team = g.teams[t], a = analyst(g, t);
  const id = g.queue[0], plan = g.phase === "bid" ? strategy(g, t) : void 0;
  return {
    franchise: t,
    activeLot: plan ? {
      id,
      player: players[id].name,
      role: players[id].role,
      base: players[id].base,
      lead: g.leader,
      highBid: g.price,
      latestPublicBids: g.bids.slice(0, 5).map((b) => ({ ...b })),
      valuation: plan.ceiling,
      legalLimit: limit(team, id),
      decision: plan.why
    } : null,
    cash: team.cash,
    overseas: count(team.ids, (p) => p.foreign),
    roleNeeds: a.gaps,
    protectedFunds: a.reserve,
    prospects: a.prospects.map((i) => ({
      id: i,
      name: players[i].name,
      role: players[i].role,
      base: players[i].base,
      foreign: players[i].foreign,
      quality: stats[i].strength,
      legalLimit: limit(team, i),
      roleMarket: trend(g, i)
    })),
    latestSales: g.sold.slice(-6).map((s) => ({ player: players[s.id].name, price: s.price, team: s.winner })),
    contingency: e.books[t].map((i) => players[i].name),
    publicBoard: teamIds.map((id2) => ({
      roleBids: [...g.observations[id2]],
      team: id2,
      cash: g.teams[id2].cash,
      slots: 25 - g.teams[id2].ids.length,
      overseasSlots: 8 - count(g.teams[id2].ids, (p) => p.foreign)
    }))
  };
}
function validate(e, t, report, r) {
  const g = e.g, ids = r?.order;
  if (!Array.isArray(ids) || !ids.length || ids.length > 3 || new Set(ids).size !== ids.length || !Number.isFinite(r.factor) || r.factor < 0.85 || r.factor > 1.15 || typeof r.reason !== "string" || typeof r.commentary !== "string")
    return;
  if (!ids.every(
    (i) => report.prospects.some((p) => p.id === i) && g.queue.concat(g.pending).includes(i) && limit(g.teams[t], i) >= players[i].base
  ))
    return;
  return {
    order: ids,
    factor: r.factor,
    reason: r.reason.slice(0, 170),
    commentary: r.commentary.slice(0, 120),
    expires: g.sold.length + 10,
    role: players[ids[0]].role,
    model: typeof r.model === "string" ? r.model.slice(0, 60) : void 0
  };
}
var env = typeof process === "undefined" ? {} : process.env;
var endpoints = {
  groq: "https://api.groq.com/openai/v1/chat/completions",
  openrouter: "https://openrouter.ai/api/v1/chat/completions"
};
var keys = {
  groq: env.GROQ_API_KEY,
  openrouter: env.OPENROUTER_API_KEY
};
var groq = (model) => ({ provider: "groq", model });
var free = (model) => ({ provider: "openrouter", model: model + ":free" });
var roster = {
  CSK: groq("openai/gpt-oss-120b"),
  DC: groq("qwen/qwen3.8-27b"),
  GT: groq("openai/gpt-oss-20b"),
  KKR: free("nvidia/nemotron-3.5-super-vl"),
  LSG: free("z-ai/glm-5.3"),
  MI: free("google/gemma-4-31b-it"),
  PBKS: free("google/gemma-4-26b-a4b-it"),
  RCB: free("nvidia/nemotron-3.5-lightning"),
  RR: groq("openai/gpt-oss-120b"),
  SRH: groq("qwen/qwen3.8-27b")
};
var backups = [groq("openai/gpt-oss-20b"), groq("qwen/qwen3.8-27b"), groq("openai/gpt-oss-120b")];
var legacy = env.ARENA_LLM_URL && env.ARENA_LLM_MODEL;
var configured = Boolean(legacy || keys.groq || keys.openrouter);
var instructions = "Advise one IPL auction franchise between lots. All money is in lakhs. Balance coverage, alternative supply, remaining cash and rival demand. Use the current lot only as market context. Rank up to 3 distinct future integer IDs from prospects. Explain how to pivot if the first choice becomes too expensive. Reply with only a JSON object with order (IDs), factor (valuation adjustment 0.85 to 1.15), reason (one short sentence to the owner), commentary (one short sentence about public market trends only). No price forecasts, fabricated facts or bid instructions.";
function parse(text) {
  const raw = String(text ?? "").replace(/```(json)?/g, "");
  const json = raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1);
  return JSON.parse(json);
}
async function ask2(url, key, body) {
  const response = await fetch(url, {
    method: "POST",
    signal: AbortSignal.timeout(16e3),
    headers: {
      "content-type": "application/json",
      "X-Title": "Auction 27 Arena",
      ...key ? { Authorization: "Bearer " + key } : {}
    },
    body: JSON.stringify(body)
  });
  if (!response.ok) throw Error("Planner unavailable " + response.status);
  return parse((await response.json()).choices?.[0]?.message?.content);
}
async function consult(report) {
  const messages = [
    { role: "system", content: instructions },
    { role: "user", content: JSON.stringify(report) }
  ];
  if (legacy) {
    const reply = await ask2(env.ARENA_LLM_URL, env.ARENA_LLM_KEY, {
      model: env.ARENA_LLM_MODEL,
      temperature: 0.15,
      max_tokens: 300,
      response_format: { type: "json_object" },
      messages
    });
    return { ...reply, model: env.ARENA_LLM_MODEL };
  }
  const chain = [roster[report.franchise], ...backups].filter((r, i, all) => keys[r.provider] && all.findIndex((x) => x.model === r.model) === i).slice(0, 3);
  let failure = Error("No planner configured");
  for (const route of chain) {
    try {
      const reply = await ask2(endpoints[route.provider], keys[route.provider], {
        model: route.model,
        temperature: 0.15,
        max_tokens: 1500,
        messages,
        ...route.provider === "groq" ? route.model.includes("gpt-oss") ? { reasoning_effort: "low", response_format: { type: "json_object" } } : {} : { reasoning: { effort: "low" } }
      });
      return { ...reply, model: route.model.replace(":free", "").split("/").pop() };
    } catch (err) {
      failure = err;
    }
  }
  throw failure;
}
var calls = [];
var perAddress = /* @__PURE__ */ new Map();
async function adviseRemote(body, address) {
  if (!configured) throw Object.assign(Error("LLM planner not configured"), { status: 503 });
  const report = body.report;
  if (!report || typeof report !== "object" || !teamIds.includes(report.franchise) || !Array.isArray(report.prospects) || !report.prospects.length || report.prospects.length > 7 || !report.prospects.every((p) => Number.isInteger(p?.id)))
    throw Object.assign(Error("Invalid report"), { status: 400 });
  const now = Date.now(), mine = (perAddress.get(address) ?? []).filter((t) => now - t < 6e4), recent = calls.filter((t) => now - t < 6e4);
  if (mine.length >= 30 || recent.length >= 240)
    throw Object.assign(Error("Planner busy"), { status: 429 });
  mine.push(now);
  perAddress.set(address, mine);
  calls.splice(0, calls.length, ...recent, now);
  if (perAddress.size > 5e3) perAddress.clear();
  return consult(report);
}
var windows = /* @__PURE__ */ new WeakMap();
var inFlight = /* @__PURE__ */ new WeakSet();
function consultLater(e, now, run = consult) {
  if (run === consult && !configured || inFlight.has(e) || e.g.paused || !["hammer", "bid"].includes(e.g.phase))
    return;
  const state = windows.get(e) ?? {};
  windows.set(e, state);
  const g = e.g;
  const t = [...teamIds].sort((a, b) => (state[a]?.at ?? 0) - (state[b]?.at ?? 0)).find((t2) => {
    const m = state[t2];
    if (!m) return g.teams[t2].ids.length < 25;
    const lost = g.sold.slice(m.observed).some((s) => e.advice[t2]?.order.includes(s.id));
    return g.teams[t2].ids.length < 25 && m.calls < 6 && now - m.at >= 45e3 && (lost || m.round !== g.round || g.sold.length >= m.observed + 16);
  });
  if (!t) return;
  const report = brief(e, t), seen = g.sold.length;
  state[t] = { at: now, calls: (state[t]?.calls ?? 0) + 1, round: g.round, observed: seen };
  if (!report.prospects.length) return;
  inFlight.add(e);
  void run(report).then((reply) => {
    if (g.sold.length > seen + 2 || g.teams[t].cash !== report.cash) return;
    const advice = validate(e, t, report, reply);
    if (advice) {
      e.advice[t] = advice;
      if (g.phase === "bid") rebuild(e, t);
    }
  }).catch(() => {
  }).finally(() => inFlight.delete(e));
}

// apps/web/src/studio/rooms.ts
var import_node_crypto = require("node:crypto");
var space = globalThis;
var localRooms = space.auctionRooms ??= /* @__PURE__ */ new Map();
function check(test, message) {
  if (!test) throw Error(message);
}
function sync(room, now) {
  const e = room.e;
  if (e) {
    let at = room.time;
    const marks = room.seats.map((s) => s.last + 3e4).filter((t) => t > at && t < now).sort((a, b) => a - b);
    for (const until of [...marks, now]) {
      const auto = room.seats.filter((s) => at >= s.last + 3e4).map((s) => s.id);
      if (auto.some((t) => !e.auto.includes(t))) e.botIn = Math.min(900, e.botIn);
      e.auto = auto;
      if (auto.includes(e.g.humans[0])) e.g.paused = false;
      advanceClock(e, Math.max(0, until - at));
      at = until;
    }
  }
  room.time = now;
}
function dispatch(body, now = Date.now(), rooms = localRooms) {
  check(body && typeof body === "object", "Invalid request");
  for (const [k, r] of rooms) if (now - r.updated > 8 * 36e5) rooms.delete(k);
  let room = rooms.get(String(body.code).toUpperCase()), seat;
  if (body.action === "single" || body.action === "host" || body.action === "join") {
    const id = body.team;
    check(id && teamIds.includes(id), "Choose a team");
    if (body.action === "host" || body.action === "single") {
      check(rooms.size < 150, "Room limit reached");
      check(body.mode === "mini" || body.mode === "mega", "Unknown mode");
      let code = "";
      do {
        code = (0, import_node_crypto.randomBytes)(4).toString("hex").toUpperCase();
      } while (rooms.has(code));
      room = { code, mode: body.mode, seats: [], time: now, updated: now };
      rooms.set(code, room);
    }
    check(room, "Unknown or expired code");
    check(!room.e, "Auction already started");
    check(!room.seats.some((s) => s.id === id), "That team is taken. Choose another.");
    seat = { id, token: (0, import_node_crypto.randomBytes)(24).toString("hex"), last: now };
    room.seats.push(seat);
  }
  check(room, "Unknown or expired code");
  seat ??= room.seats.find((s) => s.token === body.token);
  check(seat, "Seat unavailable");
  sync(room, now);
  seat.last = now;
  room.updated = now;
  if (room.e) room.e.auto = room.e.auto.filter((t) => t !== seat.id);
  let error;
  if (body.action === "leave") {
    check(!room.e, "Already live");
    room.seats = room.seats.filter((s) => s !== seat);
    if (!room.seats.length) rooms.delete(room.code);
  } else if (body.action === "start" || body.action === "single") {
    check(!room.e && room.seats[0] === seat, "Only the host can start");
    room.e = create(
      room.mode,
      room.seats.map((s) => s.id),
      (0, import_node_crypto.randomBytes)(10).toString("hex")
    );
  } else if (body.action === "command") {
    check(room.e && body.cmd, "Auction not running");
    if (body.seq !== room.e.g.seq) error = "The call changed. Check the new price.";
    else if (!act(room.e, seat.id, body.cmd, room.seats.length === 1))
      error = "Action unavailable for this call.";
  }
  if (room.e) consultLater(room.e, now);
  return {
    configured,
    advice: room.e?.advice[seat.id],
    code: room.code,
    mode: room.mode,
    you: seat.id,
    seats: room.seats.map((s) => s.id),
    offline: room.seats.filter((s) => now - s.last >= 3e4).map((s) => s.id),
    token: seat.token,
    game: room.e?.g,
    error
  };
}

// scripts/arena-server.ts
var html = (0, import_node_fs.readFileSync)((0, import_node_path.join)(__dirname, "public", "index.html"));
var port = Number(process.env.PORT || 3087);
(0, import_node_http.createServer)(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  const path = req.url?.split("?")[0];
  if (req.method === "GET" && path === "/healthz") {
    res.setHeader("Content-Type", "application/json");
    res.end('{"ok":true}');
    return;
  }
  if (req.method === "GET" && path === "/") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(html);
    return;
  }
  res.setHeader("Content-Type", "application/json");
  if (req.method !== "POST" || path !== "/api/studio" || !req.headers["content-type"]?.startsWith("application/json")) {
    res.writeHead(404);
    res.end("{}");
    return;
  }
  try {
    let body = "";
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 16e3) throw Error("Request too large");
    }
    const parsed = JSON.parse(body);
    if (parsed?.action === "advise") {
      const address = String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim() || req.socket.remoteAddress || "";
      res.end(JSON.stringify(await adviseRemote(parsed, address)));
      return;
    }
    res.end(JSON.stringify(dispatch(parsed)));
  } catch (err) {
    res.writeHead(err?.status ?? 400);
    res.end(JSON.stringify({ error: err instanceof Error ? err.message : "Invalid request" }));
  }
}).listen(
  port,
  "0.0.0.0",
  () => console.log("Arena room server on port " + port + (configured ? " \xB7 LLM planners on" : ""))
);
