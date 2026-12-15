package tests

import (
	"math"
	"testing"
	"time"

	jitter "github.com/520wheat/vibe-coding-supermarket/modules/duration-jitter/src"
)

func TestJitterDurationUnchanged(t *testing.T) {
	for _, test := range []struct {
		base     time.Duration
		fraction float64
	}{
		{0, 0.2},
		{-time.Second, 0.2},
		{time.Second, 0},
		{time.Second, -0.2},
		{time.Second, math.NaN()},
	} {
		if got := jitter.JitterDuration(test.base, test.fraction); got != test.base {
			t.Errorf("base %v with fraction %v produced %v", test.base, test.fraction, got)
		}
	}
}

func TestJitterDurationBounds(t *testing.T) {
	for _, test := range []struct {
		base     time.Duration
		fraction float64
		min      time.Duration
		max      time.Duration
	}{
		{time.Second, 0.25, 750 * time.Millisecond, 1250 * time.Millisecond},
		{time.Second, 3, 0, 2 * time.Second},
		{time.Second, math.Inf(1), 0, 2 * time.Second},
		{time.Duration(math.MaxInt64), 1, 0, time.Duration(math.MaxInt64)},
	} {
		for i := 0; i < 256; i++ {
			got := jitter.JitterDuration(test.base, test.fraction)
			if got < test.min || got > test.max {
				t.Fatalf("base %v with fraction %v produced %v outside [%v, %v]", test.base, test.fraction, got, test.min, test.max)
			}
		}
	}
}
