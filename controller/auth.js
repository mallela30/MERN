import passport from 'passport';
import LocalStrategy from 'passport-local';
import User from '../model/userModel.js';

passport.use(new LocalStrategy(async(username,password,done)=>{
  try{
    const user=await User.findOne({username});
    if(!user){
      return done(null,false,{message:"Incorrect Username"});
    }
    const isMatch = await user.comparePassword(password);

    if (!isMatch){
      return done(null,false,{message:"Incorrect Password"});
    }
    return done(null,user);
  }
  catch(err){
    return done(err);
  }
}))

export default passport;