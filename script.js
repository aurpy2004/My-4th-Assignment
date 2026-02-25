let incountList = [];
let recountList = [];

let total = document.getElementById('total');
let recount = document.getElementById('recount');
let incount = document.getElementById('incount');

const alljobs = document.getElementById('alljobs');

const mainContainer = document.querySelector('main');
const jobSection = document.getElementById("jobSection")


const btnOne = document.getElementById('btn-1');
const btnTwo = document.getElementById('btn-2');
const btnThree = document.getElementById('btn-3');

function calculate(){
    total.innerText = alljobs.children.length
    recount.innerText = recountList.length
    incount.innerText = incountList.length
}
calculate()

function toggleStyle(id){
    btnOne.classList.remove('bg-blue-500', 'text-white')
    btnTwo.classList.remove('bg-blue-500', 'text-white')
    btnThree.classList.remove('bg-blue-500', 'text-white')

    btnOne.classList.add('bg-white', 'text-black')
    btnTwo.classList.add('bg-white', 'text-black')
    btnThree.classList.add('bg-white', 'text-black')

    const selected = document.getElementById(id)

    selected.classList.remove('bg-white', 'text-black')
    selected.classList.add('bg-blue-500','text-white')
}

    mainContainer.addEventListener('click', function(event){
        const parentNode = event.target.parentNode.parentNode;
        const jobOne = parentNode.querySelector('.job-1').innerText
        const jobTwo = parentNode.querySelector('.job-2').innerText
        const jobThree = parentNode.querySelector('.job-3').innerText
        const status = parentNode.querySelector('.status').innerText
        const note = parentNode.querySelector('.note').innerText

        const jobInfo = {
            jobOne,
            jobTwo,
            jobThree,
            status,
            note
        }
       const infoExist = incountList.find(item=> item.jobOne == jobInfo.jobOne)

       if(!infoExist){
        incountList.push(jobInfo)
       }
})

function interviews (){
    jobSection.innerHTML =''

    for(let job of incountList){
        let div =document.createElement('div');
        div.className
    }
}
