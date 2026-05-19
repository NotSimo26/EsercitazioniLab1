interface TreeNode<T> {
    value: T;
    left: TreeNode<T> | null;
    right: TreeNode<T> | null;
}

function maxDepth<T>(root: TreeNode<T> | null): number {
    if (!root){return 0};
    return 1+ Math.max(maxDepth(root.left), maxDepth(root.right));
}
function levelOrder<T>(root: TreeNode<T> | null): T[][] {
    const result: T[][] = [];
    if (root === null) return result;
    let queue: (TreeNode<T> | null)[] = [root];
    while (queue.length > 0) {
        let values: T[] = [];
        let toVisit: TreeNode<T>[] = [];
        for (let i = 0; i < queue.length; i++) {
            let node = queue[i];
            if (node){
                values.push(node.value);
                if (node.left) toVisit.push(node.left);
                if (node.right) toVisit.push(node.right);
            }
        }
        queue = toVisit;
        result.push(values);
    }
    return result;
}

// --- Spazio per i tuoi test ---
const root1: TreeNode<number> = {
    value: 3,
    left: { value: 9, left: null, right: null },
    right: {
        value: 20,
        left: { value: 15, left: null, right: null },
        right: { value: 7, left: null, right: null }
    }
};

//console.log(maxDepth(root1))
console.log(levelOrder(root1))