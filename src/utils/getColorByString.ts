const colors = [
    '#E57373',
    '#64B5F6',
    '#81C784',
    '#BA68C8',
    '#FFB74D',
    '#4DB6AC',
]

export function getColorByString(value: string): string {
    let hash = 0

    for (let index = 0; index < value.length; index += 1) {
        hash = (hash * 31 + value.charCodeAt(index)) | 0
    }

    return colors[Math.abs(hash) % colors.length]
}