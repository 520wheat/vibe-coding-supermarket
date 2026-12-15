// SPDX-License-Identifier: Apache-2.0
// Adapted from SRE-Buddy. The extracted function saturates at the duration limit.
package jitter

import (
	"math"
	"math/rand/v2"
	"time"
)

// JitterDuration applies a uniform random offset up to fraction of base.
// A nonpositive base or fraction and a NaN fraction leave base unchanged.
// Fractions above 1 are capped at 1. Oversized results saturate at MaxInt64.
func JitterDuration(base time.Duration, fraction float64) time.Duration {
	if base <= 0 || fraction <= 0 || math.IsNaN(fraction) {
		return base
	}

	fraction = math.Min(fraction, 1)
	result := float64(base) * (1 + fraction*(2*rand.Float64()-1))
	if result >= float64(math.MaxInt64) {
		return time.Duration(math.MaxInt64)
	}
	return time.Duration(result)
}
