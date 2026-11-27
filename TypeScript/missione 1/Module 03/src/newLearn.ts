//console.log("Works");

enum color {
    red = "red",
    green = "green",
    blue = "blue",
}
type tShart = {
    size : number,
    color : string,
}

const tShart1 : tShart = {
    size : 40,
    color : color.red,
}

const tShart2 : tShart = {
    size : 40,
    color : color.green,
}
