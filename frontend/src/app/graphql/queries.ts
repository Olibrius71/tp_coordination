import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
    query GetProducts {
        product {
            id
            name
            quantity
            comment
            created_at
            company_id
            company {
                id
                name
            }
        }
    }
`;
