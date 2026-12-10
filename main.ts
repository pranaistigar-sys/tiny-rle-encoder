f=require("fs");p=f.globSync((process.env.MAKEFUN_INPUT_DIR||"/input")+"/*")[0];f.writeFileSync(p.replace(/in/g,"out"),(f.readFileSync(p)+"").replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:""))
