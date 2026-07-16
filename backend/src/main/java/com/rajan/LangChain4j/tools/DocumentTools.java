package com.rajan.LangChain4j.tools;

import com.rajan.LangChain4j.service.RagQuestionService;
import dev.langchain4j.agent.tool.P;
import dev.langchain4j.agent.tool.Tool;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DocumentTools {

    private final RagQuestionService ragQuestionService;

    @Tool("""
            Search corporate documents and financial metrics.
            Use this to retrieve company policies, HR guidelines, confidential reports, 
            and financial data (such as project revenue or Tawseel metrics). 
            
            This tool dynamically filters results and restricts data access 
            based on the provided user role.
            """)
    public String searchCompanyDocuments(
            @P("User question about uploaded company documents")
            String question,

            @P("User role like EMPLOYEE, HR, FINANCE, MD, CEO")
            String userRole
    ) {
        System.out.println("DOCUMENT TOOL CALLED");
        System.out.println("QUESTION = " + question);
        System.out.println("ROLE = " + userRole);

        return ragQuestionService.ask(question, userRole);
    }
}