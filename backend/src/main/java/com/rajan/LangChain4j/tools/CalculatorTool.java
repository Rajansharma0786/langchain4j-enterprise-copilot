package com.rajan.LangChain4j.tools;

import dev.langchain4j.agent.tool.P;
import dev.langchain4j.agent.tool.Tool;
import org.springframework.stereotype.Component;

@Component
public class CalculatorTool {

    @Tool("Adds two numbers together")
    public double add(
            @P("The first number") double a,
            @P("The second number") double b
    ) {
        System.out.println("DEBUG: Tool 'add' called with " + a + " and " + b);
        return a + b;
    }

    @Tool("Subtracts the second number from the first number")
    public double subtract(
            @P("The base number") double a,
            @P("The number to subtract") double b
    ) {
        System.out.println("DEBUG: Tool 'subtract' called with " + a + " and " + b);
        return a - b;
    }
}
