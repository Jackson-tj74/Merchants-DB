import mongoose from "mongoose";

const MerchantsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required:true
    },

    city: {
      type:String,
      required: true
    
    },

    startYear: {
      type: Number,
      required:false
    
      
    },
  },
  {
    timestamps: true,
  }
);

const Merchant = mongoose.model("Merchant", MerchantsSchema);
export default Merchant;

