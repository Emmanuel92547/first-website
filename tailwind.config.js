/** @type {import('tailwindcss').Config} */
export default {
  content: [
     "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  fontFamily:{
      jost:["jost","san-serif"],
      Lobster:["Lobster", "sans-serif"]
     },
     container:{
      padding:{
       DEFAULT:"15px",
      
      }
     }
      ,
    screens:{
      sm:"640px",
      md:"768px",
      lg:"960px",
      xl:"133px"
    },
    
  },
  
  plugins: [],
}

