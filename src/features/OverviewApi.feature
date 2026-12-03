Feature: OIP API OVERVIEW
    # kafka summary page
    @kafkamonitoringwhenselectvalidtenant
    Scenario: Valid request when select tenant
        Given I build dynamic headers with:
            | key         | value                                |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9-74dd3dfc20ed |
        Given I am 'valid_token' authenticated on 'oip_service' service is
        When I send "GET" request to "kafkasummary" on "oip_service" service
        Then The response status should be 200
            And I save response body as "responseBody"

    @kafkamonitoringwhenselectinvalidtenant
    Scenario: Valid request when select tenant
        Given I build dynamic headers with:
            | key         | value                   |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9 |
        Given I am 'valid_token' authenticated on 'oip_service' service is
        When I send "GET" request to "kafkasummary" on "oip_service" service
        Then The response status should be 403
            And I save response body as "responseBody"

    @kafkamonitoringwithinvalidtoken
    Scenario: Invalid request with invalid token
        Given I build dynamic headers with:
            | key         | value                                |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9-74dd3dfc20ed |
        Given I am '<token>' authenticated on 'oip_service' service is
        When I send "GET" request to "kafkasummary" on "oip_service" service
        Then The response status should be 401
            And I save response body as "responseBody"
        Examples:
            | token         |
            | invalid_token |
            | no_token      |