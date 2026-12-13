# Finding a question worth answering

A good formulation changes what is cheap to learn. Start by trying to remove the apparent difficulty.

## Take the limit

Imagine unlimited compute with the same observations. Could distinct worlds still produce those observations and require different decisions? Construct such a pair. It identifies a missing measurement. If more observations suffice, ask how their cost grows. If the answer is already determined but hard to recover, concentrate on representation or search.

Now give the strongest alternative the improvement you were about to claim. Would the idea still be interesting? Express both methods on the same state, cost and output. Locate the first operation where their predictions differ. It might be the coordinate system, the allowed intervention, or the information available at decision time.

## A scalar can hide the direction you need

Suppose a least-squares solver sees a two-component mismatch and a weak preference for moving toward one. Its objective is

    F(x) = (1 + x²)/2 + (x − 1)²/20.

Two interfaces return residuals with exactly that objective.

    components   [1, x, (x − 1)/√10]
    aggregated   [√(1 + x²), (x − 1)/√10]

At zero, both gradients are −0.1. The first interface gives a Gauss–Newton curvature of 1.1. The second gives 0.1 because the derivative of the norm vanishes. An undamped step with the components reaches the exact minimizer 1/11. The aggregated step goes to 1, increasing the cost from 0.55 to 1.

For a nonzero vector residual q with Jacobian J, write u = q/‖q‖. Replacing q by its norm removes the positive semidefinite term Jᵀ(I − uuᵀ)J from the Gauss–Newton matrix. A first derivative comparison of the scalar objective cannot reveal this loss.

**What should travel?** Predict the largest discrepancy where a perturbation turns q with little change in length. Try a radial perturbation as a control. In a different field, ask what information a compressed observation must retain for the *next operation*. Reconstructing a number and choosing a direction require different information.

## Make explanations disagree

A measurement rises after changing a control. Two accounts fit equally well. The control helped, or the instrument warmed up. Taking more readings in the same order can make both accounts look more certain.

For an additive linear drift, compare A B B A at equally spaced times. Both treatments now have the same mean observation time. Reverse the order across blocks. If the intervention has memory, vary the recovery interval and measure the carryover. If the change appears only on a shared instrument, separate queue time from physical response.

The intervention comes from the rival explanation. When all rivals survive, change what is observed. When they all fail, keep the unexpected pattern and rebuild the candidate set.

## Give a surprising result room

Before reading the proposed mechanism, predict a nearby case from the raw result. Ask another investigator, or take a fresh pass, to find the simplest process producing the same observation. Carry both explanations to the observation that would make you change course. A rare anomaly can deserve more attention than the current winner if explaining it would change a whole class of decisions.
