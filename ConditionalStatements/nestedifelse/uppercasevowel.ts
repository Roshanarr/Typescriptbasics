let lname:String="AMITH"
if(lname.toUpperCase()==lname && (lname.charAt(0)=='A'||lname.charAt(0)=='E'||lname.charAt(0)=='I'||lname.charAt(0)=='O'||lname.charAt(0)=='U')){
    console.log("Uppercase vowel")
}
else if(lname.toLowerCase()==lname && (lname.charAt(0)=='a'||lname.charAt(0)=='e'||lname.charAt(0)=='i'||lname.charAt(0)=='o'||lname.charAt(0)=='u')){
    console.log("Lowercase vowel")
}
else{
    console.log("Not a vowel")
}