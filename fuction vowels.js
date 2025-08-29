function vowels(name)
{
    vow=[]
    for(i=0;i<name.length;i++)
    {
        if(name[i]=='a'||name[i]=='e'||name[i]=='i'||name[i]=='o'||name[i]=='u')
        {
          vow.push(name[i]);
        }
    }
    return vow.length;
}
vo=prompt("enter the name");
console.log(vowels(vo));
