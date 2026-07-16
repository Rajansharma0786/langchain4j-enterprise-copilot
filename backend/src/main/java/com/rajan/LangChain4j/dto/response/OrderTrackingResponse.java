package com.rajan.LangChain4j.dto.response;

public record OrderTrackingResponse(
        String orderId,
        String status,
        String trackingNumber
) {}
