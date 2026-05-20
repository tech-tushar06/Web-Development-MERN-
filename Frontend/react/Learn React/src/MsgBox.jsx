export default function MsgBox({name,textColor}){
    let styles = {color: textColor};
    return (
        <h1 style = {styles}>Hello,{name}</h1>
    );
}