export function factorial(n: number): number {
    if (n < 0) {
        throw new Error("Fatorial não é definido para números negativos.");
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

export function calculateMM1Metrics(
    lambda: number,
    mu: number
): {
    rho: number;
    L: number;
    Lq: number;
    W: number;
    Wq: number;
    P0: number;
} {
    if (lambda <= 0 || mu <= 0) {
        throw new Error(
            "A taxa de chegada e a taxa de serviço devem ser maiores que zero."
        );
    }

    if (lambda >= mu) {
        throw new Error(
            "O sistema é instável (a taxa de chegada deve ser menor que a taxa de serviço)."
        );
    }

    const rho = lambda / mu; // Utilização
    const L = rho / (1 - rho); // Número médio de clientes no sistema
    const Lq = (rho * rho) / (1 - rho); // Número médio de clientes na fila
    const W = 1 / (mu - lambda); // Tempo médio no sistema
    const Wq = rho / (mu - lambda); // Tempo médio na fila

    return {
        rho: rho,
        L: L,
        Lq: Lq,
        W: W,
        Wq: Wq,
        P0: 1 - rho,
    };
}

export function calculateMMcMetrics(
    lambda: number,
    mu: number,
    c: number
): {
    P0: number;
    Pqueue: number;
    rho: number;
    L: number;
    Lq: number;
    W: number;
    Wq: number;
} {
    if (lambda <= 0 || mu <= 0 || c <= 0) {
        throw new Error(
            "Taxa de chegada, taxa de serviço e número de servidores devem ser maiores que zero."
        );
    }

    const rho = lambda / (c * mu); // Utilização

    if (rho >= 1) {
        throw new Error(
            "Sistema é instável (taxa de chegada deve ser menor que c vezes a taxa de serviço)."
        );
    }

    // Cálculo de P0 (probabilidade de zero clientes no sistema)
    let sum = 0;
    for (let n = 0; n < c; n++) {
        sum += Math.pow(lambda / mu, n) / factorial(n);
    }
    const P0 =
        1 / (sum + Math.pow(lambda / mu, c) / (factorial(c) * (1 - rho)));
    const Pqueue =
        ((P0 * 1) / (1 - rho)) * (Math.pow(lambda / mu, c) / factorial(c)); // Probabilidade de haver fila
    const Lq =
        (P0 * Math.pow(lambda / mu, c) * rho) /
        (factorial(c) * Math.pow(1 - rho, 2)); // Número médio de clientes na fila
    const L = Lq + lambda / mu; // Número médio de clientes no sistema
    const Wq = Lq / lambda; // Tempo médio na fila
    const W = Wq + 1 / mu; // Tempo médio no sistema

    return {
        P0: P0,
        Pqueue: Pqueue,
        rho: rho,
        L: L,
        Lq: Lq,
        W: W,
        Wq: Wq,
    };
}

export function calculateMM1KMetrics(
    lambda: number,
    mu: number,
    K: number
): {
    P0: number;
    PK: number;
    lambdaEff: number;
    rho: number;
    L: number;
    Lq: number;
    W: number;
    Wq: number;
} {
    if (lambda <= 0 || mu <= 0 || K <= 0) {
        throw new Error(
            "Taxa de chegada, taxa de serviço e capacidade do sistema devem ser maiores que zero."
        );
    }

    const rho = lambda / mu; // Utilização
    let P0: number; // Probabilidade de zero clientes no sistema
    let PK: number; // Probabilidade de K clientes no sistema
    let lambdaEff: number; // Taxa de chegada efetiva
    let L: number; // Número médio de clientes no sistema

    if (rho === 1) {
        P0 = 1 / (K + 1);
        PK = 1 / (K + 1);
        lambdaEff = lambda * (1 - PK);
        L = K / 2;
    } else {
        P0 = (1 - rho) / (1 - Math.pow(rho, K + 1));
        PK = ((1 - rho) / (1 - Math.pow(rho, K + 1))) * Math.pow(rho, K);
        lambdaEff = lambda * (1 - PK);
        L =
            (rho *
                (1 - (K + 1) * Math.pow(rho, K) + K * Math.pow(rho, K + 1))) /
            ((1 - rho) * (1 - Math.pow(rho, K + 1)));
    }
    const Lq = L - (1 - P0); // Número médio de clientes na fila
    const W = L / lambdaEff; // Tempo médio no sistema
    const Wq = Lq / lambdaEff; // Tempo médio na fila

    return {
        P0: P0,
        PK: PK,
        lambdaEff: lambdaEff,
        rho: rho,
        L: L,
        Lq: Lq,
        W: W,
        Wq: Wq,
    };
}

export function calculateMMcKMetrics(
    lambda: number,
    mu: number,
    c: number,
    K: number
): {
    P0: number;
    PK: number;
    lambdaEff: number;
    rhoEff: number;
    rho: number;
    L: number;
    Lq: number;
    W: number;
    Wq: number;
} {
    if (lambda <= 0 || mu <= 0 || c <= 0 || K <= 0) {
        throw new Error(
            "Taxa de chegada, taxa de serviço, número de servidores e capacidade devem ser maiores que zero."
        );
    }
    if (K < c) {
        throw new Error(
            "Capacidade do sistema (K) deve ser maior ou igual ao número de servidores (c)."
        );
    }

    const a = lambda / mu; // Offered load
    const rho = a / c; // Utilização (intensidade de tráfego)

    let P0: number; // Probabilidade de zero clientes
    let Lq: number; // Número médio na fila

    // --- Cálculo de P0 ---
    let sum1 = 0;
    for (let n = 0; n < c; n++) {
        sum1 += Math.pow(a, n) / factorial(n);
    }

    const sum2Factor = Math.pow(a, c) / factorial(c);
    let sum2: number;

    // Caso especial: rho = 1 (lambda = c * mu)
    if (Math.abs(rho - 1) < 1e-9) {
        sum2 = sum2Factor * (K - c + 1);
        P0 = 1 / (sum1 + sum2);
    } else {
        // Caso padrão: rho != 1
        sum2 = sum2Factor * ((1 - Math.pow(rho, K - c + 1)) / (1 - rho));
        P0 = 1 / (sum1 + sum2);
    }

    // --- Cálculo das Métricas ---

    // Probabilidade de Perda (PK)
    const PK = P0 * (Math.pow(a, K) / (factorial(c) * Math.pow(c, K - c)));

    // Taxa de chegada efetiva
    const lambdaEff = lambda * (1 - PK);

    // Número médio na fila (Lq)
    if (Math.abs(rho - 1) < 1e-9) {
        // Caso especial: rho = 1
        Lq = (P0 * sum2Factor * ((K - c) * (K - c + 1))) / 2;
    } else {
        // Caso padrão: rho != 1
        const term1 = 1 - Math.pow(rho, K - c + 1);
        const term2 = (1 - rho) * (K - c + 1) * Math.pow(rho, K - c);
        Lq = P0 * sum2Factor * rho * ((term1 - term2) / Math.pow(1 - rho, 2));
    }

    // Número médio no sistema (L)
    const L = Lq + lambdaEff / mu;

    // Tempo médio no sistema (W)
    const W = L / lambdaEff;

    // Tempo médio na fila (Wq)
    const Wq = Lq / lambdaEff;

    // Utilização efetiva dos servidores
    const effectiveRho = lambdaEff / (c * mu);

    return {
        P0: P0,
        PK: PK,
        lambdaEff: lambdaEff,
        rhoEff: effectiveRho,
        rho: rho,
        L: L,
        Lq: Lq,
        W: W,
        Wq: Wq,
    };
}

export function calculateMD1Metrics(
    lambda: number,
    serviceTime: number
): {
    rho: number;
    P0: number;
    L: number;
    Lq: number;
    W: number;
    Wq: number;
} {
    if (lambda <= 0 || serviceTime <= 0) {
        throw new Error(
            "Taxa de chegada e tempo de serviço devem ser maiores que zero."
        );
    }

    const rho = lambda * serviceTime; // Utilização (λ / μ)

    if (rho >= 1) {
        throw new Error(
            "Sistema é instável (taxa de chegada deve ser menor que a taxa de serviço)."
        );
    }

    // Fórmula de Pollaczek–Khinchine para M/D/1
    const Lq = (rho * rho) / (2 * (1 - rho)); // Número médio de clientes na fila

    const L = Lq + rho; // Número médio de clientes no sistema
    const Wq = Lq / lambda; // Tempo médio na fila
    const W = Wq + serviceTime; // Tempo médio no sistema
    const P0 = 1 - rho; // Probabilidade de sistema vazio

    return {
        rho: rho,
        P0: P0,
        L: L,
        Lq: Lq,
        W: W,
        Wq: Wq,
    };
}

export function calculateMG1Metrics(
    lambda: number,
    meanServiceTime: number,
    sigma: number
): {
    rho: number;
    Cv2: number;
    P0: number;
    L: number;
    Lq: number;
    W: number;
    Wq: number;
} {
    if (lambda <= 0 || meanServiceTime <= 0) {
        throw new Error(
            "Taxa de chegada e tempo de serviço devem ser maiores que zero."
        );
    }
    if (sigma < 0) {
        // Variância pode ser 0 (M/D/1), mas não negativa.
        throw new Error("Variância do tempo de serviço não pode ser negativa.");
    }

    const rho = lambda * meanServiceTime; // Utilização

    if (rho >= 1) {
        throw new Error(
            "Sistema é instável (utilização rho deve ser menor que 1)."
        );
    }

    // Coeficiente de Variação ao Quadrado (Cv^2)
    // Se varianceOfServiceTime = 0 e meanServiceTime > 0, Cv2 será 0 (caso M/D/1)
    const Cv2 = sigma / (meanServiceTime * meanServiceTime);

    // Fórmula de Pollaczek-Khinchine para Lq
    const Lq = (rho * rho * (1 + Cv2)) / (2 * (1 - rho));

    // Métricas restantes
    const L = Lq + rho; // Número médio de clientes no sistema
    const Wq = Lq / lambda; // Tempo médio na fila
    const W = Wq + meanServiceTime; // Tempo médio no sistema
    const P0 = 1 - rho; // Probabilidade de sistema vazio

    return {
        rho: rho,
        Cv2: Cv2,
        P0: P0,
        L: L,
        Lq: Lq,
        W: W,
        Wq: Wq,
    };
}
