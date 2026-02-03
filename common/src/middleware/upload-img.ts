import multer from 'multer';

const storage = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null,'.upload/')
    },
    filename: (req, file, cb)=>{
        cb(null, file.fieldname + '-' + Date.now())}  
})

const upload = multer({storage}).array('images')

export { upload as uploadImages } 