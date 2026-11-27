type circle = {
    radius: number,
}

type square = {
    length: number,
    height: number
}

type triangle = {
    base: number,
    height: number
}

function calculateArea(shape : circle | square | triangle) : number {
    if('radius'in shape){
        return Math.PI * shape.radius * shape.radius;
    }

}