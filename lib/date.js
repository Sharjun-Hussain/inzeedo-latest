const M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const nice = (d) => { const [y, m, n] = d.split("-").map(Number); return `${n} ${M[m - 1]} ${y}`; };
