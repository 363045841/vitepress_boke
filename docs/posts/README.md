### 核心公式
对于任意 $n$ 阶方阵 $A$，伴随矩阵 $A^*$ 满足：
$$
AA^{*} = A^{*}A = \lvert A \rvert E
$$

### 解题步骤
1. **行列式关系**  
   由题意 $\lvert A \rvert = \lvert A^* \rvert$，根据伴随矩阵性质：
   $$
   \lvert AA^{*} \rvert = \big\lvert \lvert A \rvert E \big\rvert
   $$

2. **展开计算**  
   左边：$\lvert AA^{*} \rvert = \lvert A \rvert \cdot \lvert A^{*} \rvert = \lvert A \rvert^2$  
   右边：$\big\lvert \lvert A \rvert E \big\rvert = \lvert A \rvert^n$

3. **建立方程**  
   当 $n=3$ 时：
   $$
   \lvert A \rvert^2 = \lvert A \rvert^3 \Rightarrow \lvert A \rvert^2(1 - \lvert A \rvert) = 0
   $$

4. **排除零解**  
   题目隐含 $\lvert A \rvert \ne 0$，故：
   $$
   \lvert A \rvert = 1
   $$

### 最终答案
$\boxed{B}$
