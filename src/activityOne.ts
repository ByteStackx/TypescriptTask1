type Employee = {
    fullName: [firstName: string, lastName: string], 
    age: number, 
    department: string, 
    skills: string[], 
    isActive: boolean
}

let employeeOne: Employee = {
    fullName: ["John", "Doe"], 
    age: 30, 
    department: "Engineering", 
    skills: ["Javascript", "Python", "C++"], 
    isActive: true
}

let employeeTwo: Employee = {
    fullName: ["Jane", "Smith"],
    age: 25,
    department: "Marketing",
    skills: ["SEO", "Social Media", "Content Creation"],
    isActive: false
}

function logEmployee(employee: Employee) {
    console.log("--- Employee Details ---");
    console.log(`Name: ${employee.fullName[0]} ${employee.fullName[1]}`);
    console.log(`Age: ${employee.age}`);
    console.log(`Department: ${employee.department}`);
    console.log(`Skills: ${employee.skills[0]}, ${employee.skills[1]}, ${employee.skills[2]}`);
    let outcome = "";
    if(employee.isActive) {
        outcome = "Yes";
    }
    else {
        outcome = "No";
    }
    console.log(`Active: ${outcome}`);
    console.log("------------------------------");
    
}

logEmployee(employeeOne);
logEmployee(employeeTwo);