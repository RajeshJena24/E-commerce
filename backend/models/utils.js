import jwt from 'jsonwebtoken'

export const generateToken = (userId,email,res) => {
    const token = jwt.sign({userId,email},process.env.JWT_SECRET,{expiresIn:"7d"});

    res.cookie("jwt",token, {
        httpOnly:true,
        secure:false,
        sameSite:"Lax",
        maxAge: 7*24*60*60*1000
    })
    return token;
}