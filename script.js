class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

class Prosecutor extends Person {
  constructor(name, age) {
    super(name, age);
  }

  prosecutor(defendant, caseObj) {
    console.log(`\n--- Case Filed ---`);
    console.log(`Name: ${defendant.name}`);
    console.log(`Age: ${defendant.age} years old`);
    console.log(`Case Title: ${caseObj.title}`);
    console.log(`Filed by: ${this.name}`);
  }
}

class Defendant extends Person {
  constructor(name, age) {
    super(name, age);
    this.case = null;
  }
  assignCase(caseObj) {
    this.case = caseObj;
  }
}

class Case {
  constructor(title, years, months, days, minAge, maxAge) {
    this.title = title;
    this.imprisonmentTerm = { years, months, days };
    this.ageLimit = { minAge, maxAge };
  }

  computeReleaseDate(startDate) {
    let releaseDate = new Date(startDate);
    releaseDate.setFullYear(
      releaseDate.getFullYear() + this.imprisonmentTerm.years
    );
    releaseDate.setMonth(releaseDate.getMonth() + this.imprisonmentTerm.months);
    releaseDate.setDate(releaseDate.getDate() + this.imprisonmentTerm.days);
    return releaseDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
}

class TrialCourt {
  static initiateTrial(defendant, prosecutor, trialDate = new Date()) {
    let caseObj = defendant.case;
    if (!caseObj) {
      console.log("No case assigned to defendant.");
      return;
    }
    let minAge = caseObj.ageLimit.minAge;
    let maxAge = caseObj.ageLimit.maxAge;

    if (defendant.age < minAge || defendant.age > maxAge) {
      console.log(`Verdict: NOT GUILTY`);
      return;
    }

    console.log(`Verdict: GUILTY`);
    let releaseDate = caseObj.computeReleaseDate(trialDate);
    console.log(`Release date: ${releaseDate}`);
  }
}

let case1 = new Case("Malicious Mischief", 3, 3, 3, 18, 75);
let prosecutor1 = new Prosecutor("John", 30);
let defendant1 = new Defendant("Girlie", 5);

defendant1.assignCase(case1);
prosecutor1.prosecutor(defendant1, case1);
TrialCourt.initiateTrial(defendant1, prosecutor1);

let case2 = new Case("Malicious Mischief", 3, 3, 3, 18, 75);
let prosecutor2 = new Prosecutor("John", 30);
let defendant2 = new Defendant("Onel", 25);

defendant2.assignCase(case2);
prosecutor2.prosecutor(defendant2, case2);

let trialDate = new Date("December 17, 2020");
TrialCourt.initiateTrial(defendant2, prosecutor2, trialDate);