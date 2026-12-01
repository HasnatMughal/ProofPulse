const mongoose = require("mongoose");
const crypto = require('crypto')
const dotenv = require('dotenv')
const RedeemCode = require('../Models/RedeemCode')
const fs = require('fs')

dotenv.config()


async function generateAndUploadToDB(){
    try {
        const codes = new Set()

 while(codes.size < 100){
    const randomByte = crypto.randomBytes(4).toString('hex')
    const code = "PP-" + randomByte.toUpperCase()
    codes.add(code)
}

const codesArray = Array.from(codes)

const codeDocs = codesArray.map((codeNum) => {
    return {code: codeNum}
})

       await mongoose.connect(process.env.MONGODB_URL)
       const uploadingCodes = await RedeemCode.insertMany(codeDocs)

       fs.writeFileSync("codes.csv", codesArray.join("\n"))
       console.log('Success')

       process.exit(0)


    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}


generateAndUploadToDB()
