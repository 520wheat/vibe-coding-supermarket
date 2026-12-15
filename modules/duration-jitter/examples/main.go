package main

import (
	"fmt"
	"time"

	jitter "github.com/520wheat/vibe-coding-supermarket/modules/duration-jitter/src"
)

func main() {
	delay := jitter.JitterDuration(time.Second, 0.2)
	fmt.Printf("Next retry delay: %v\n", delay)
}
