//console.log("Works");
var color;
(function (color) {
    color["red"] = "red";
    color["green"] = "green";
    color["blue"] = "blue";
})(color || (color = {}));
const tShart1 = {
    size: 40,
    color: color.red,
};
const tShart2 = {
    size: 40,
    color: color.green,
};
export {};
