function demo(...names){
    console.log("args : ", names.length, " -> ", names, "\n")
    const word = "India"
    if(names.includes(word))
        console.log("India is present in names")
}

demo("Sunbeam", "Infotech")
demo("Aastha", 12, "India", "Maharashtra")