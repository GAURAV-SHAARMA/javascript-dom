// we have to selct complete form 

const form = document.querySelector('form')

// this usecase will give you empty value
// const height = parseInt(document.querySelector('#height').value)

form.addEventListener('submit' , function(e){
    // have to stop default action of form (gete and post
    e.preventDefault()
    // now id -> height ki value (default in string converted to Int)
    const height = parseInt(document.querySelector('#height').value)
   
    //ager ye bahar likhte to dikkat hoti kyunki we need to get value on clicking only ager bahar likhte to page reload hote hi usme value empty ho jati
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results')
    const guide = document.querySelector('#weight-guide')

    if(height === '' || height < 0 || isNaN(height)){
        results.innerHTML = `Please give a valid height ${height}`        
    }
    else if(weight === '' || weight < 0 || isNaN(weight)){
        results.innerHTML = `Please give a valid weight ${weight}`        
    }
    else{
        const BMI = (weight / ((height*height)/10000)).toFixed(2);

        const categories = guide.querySelectorAll('p')

        let category;

        if(BMI < 18.6){
            category = categories[0].innerText;
        }
        if(BMI <= 24.9){
            category = categories[1].innerText;
        }
        if(BMI > 24.9){
            category = categories[2].innerText;
        }


        // show the result 
        results.innerHTML = `<span>${BMI} - ${category}</span>`
        
    }

    
})
// isNaN() in JavaScript stands for "Is Not a Number"
// It checks whether a given value is NOT a valid number.
// - Returns true if the value is Not a Number.
// - Returns false if the value can be converted into a number.