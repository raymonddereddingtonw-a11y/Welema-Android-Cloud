package main

import (
    "encoding/json"
    "log"
    "net/http"
    "time"
)

type ServiceStatus struct {
    Name      string `json:"name"`
    Status    string `json:"status"`
    Target    string `json:"target"`
    Timestamp string `json:"timestamp"`
}

func health(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")

    result := ServiceStatus{
        Name:      "WELEMA MAIN POWER",
        Status:    "ONLINE",
        Target:    "3 EH/s",
        Timestamp: time.Now().UTC().Format(time.RFC3339),
    }

    json.NewEncoder(w).Encode(result)
}

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("/health", health)

    server := &http.Server{
        Addr:              "127.0.0.1:18762",
        Handler:           mux,
        ReadHeaderTimeout: 5 * time.Second,
    }

    log.Println("WELEMA MAIN POWER")
    log.Println("Porta: 18762")

    log.Fatal(server.ListenAndServe())
}
