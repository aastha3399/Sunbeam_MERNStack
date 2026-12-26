function success(data){
    return {stauts:"success", data}
}

function error(message){
    return {stauts:"error", message}
}

module.exports = {success, error}