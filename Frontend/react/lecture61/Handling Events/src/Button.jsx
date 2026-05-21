 function printHello(){
    console.log("Hello!");
 }

 function printBye() {
    console.log("Bye!");
 }

 function handleMouseOver() {
    console.log("You double clicked!");
 }

export default function() {
    return (
        <div>
            <button onClick={printHello}>Click Me!</button>
            <p onClick={printBye}>This para is for event demo!</p>
            <p onMouseOver={handleMouseOver}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Esse unde quo ipsum aut reprehenderit molestias saepe consequatur error dolorem suscipit porro nisi similique aperiam possimus, ex sint at. Accusamus pariatur, iusto sit id ipsa quisquam eligendi? Deleniti dolorem facere eius, aut exercitationem nostrum nam obcaecati inventore ratione assumenda, praesentium ipsum.</p>
        </div>
    );
}