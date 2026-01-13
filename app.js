async function getData(){
    try{
        const response = await fetch('https://gist.githubusercontent.com/yash2324/aabffcf0729fd5750d9d21af9a1230c8/raw/7f67278d9b0da6da59115ed564d4d5cc378bdd00/fe02_week1_challenge.json')
        return await response.json();
    }
    catch (err){
        console.log(`Error: ${err}`);
    }
}

const result = await getData();

function sortEmp() {
    for(let i = 0; i < result.length - 1; i++) {
        for(let j = i + 1; j < result.length; j++) {
            if(result[j].salary > result[i].salary) {
                [result[i], result[j]] = [result[j], result[i]]
            }
        }
    }
}

console.log(sortEmp())

function summaryList() {
    const list = [];
    result.forEach(element => {
        if(element.experience > 3) {
            const summary = new Object();
            summary.name = element.name;
            summary.department = element.department;
            summary.bonus = element.salary * element.experience * 0.10;
            list.push(summary);
        }
    });
    return list;
} 

console.log(summaryList());
    
function totalSalary() {
    let total = 0;
    result.forEach(ele => {
        if(ele.experience > 3) {
            total += ele.salary;
        }
    })
    return total;
}

console.log(totalSalary());

